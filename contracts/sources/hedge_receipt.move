/// Predict Hedge Receipt - On-chain record of a treasury hedge via DeepBook Predict
/// Each receipt tracks exposure, protection range, premium paid, and settlement status.
module hedge_receipt::hedge_receipt;

use sui::object::{Self, ID, UID};
use sui::transfer;
use sui::tx_context::{Self, TxContext};
use std::string::{Self, String};

// ─── Status Constants ───

/// Hedge position is active (not yet settled)
const STATUS_ACTIVE: u8 = 0;
/// Hedge settled in-the-money (protection paid out)
const STATUS_IN_THE_MONEY: u8 = 1;
/// Hedge settled out-of-the-money (premium lost)
const STATUS_OUT_OF_THE_MONEY: u8 = 2;

// ─── Error Codes ───

/// Cannot settle an already-settled hedge
const EAlreadySettled: u64 = 1;
/// Settlement requires a non-zero settled_at timestamp
const EInvalidSettlementTime: u64 = 2;
/// Exposure value must be positive
const EZeroExposure: u64 = 3;
/// Premium must be positive
const EZeroPremium: u64 = 4;
/// Protection high must be > low
const EInvalidProtectionRange: u64 = 5;

// ─── Structs ───

/// A single hedge receipt recording a treasury protection position.
public struct HedgeReceipt has key, store {
    id: UID,
    /// Address of the treasury / owner who opened the hedge
    owner: address,
    /// Total exposure amount being hedged (in base units, e.g. MIST for SUI)
    exposure: u64,
    /// Coin symbol of the exposure (e.g. "SUI", "BTC")
    exposure_coin: String,
    /// DeepBook Predict market identifier
    hedge_market: String,
    /// Premium paid for the protection (in MIST)
    premium: u64,
    /// Lower bound of the protection range (price in USD cents)
    protection_low: u64,
    /// Upper bound of the protection range (price in USD cents)
    protection_high: u64,
    /// Current status: 0=Active, 1=InTheMoney, 2=OutOfTheMoney
    pnl_status: u8,
    /// Timestamp when the hedge was created
    created_at: u64,
    /// Timestamp when the hedge was settled
    settled_at: u64,
}

// ─── Events ───

/// Emitted when a new hedge is created
public struct HedgeCreated has copy, drop {
    receipt_id: ID,
    owner: address,
    exposure: u64,
    exposure_coin: String,
    hedge_market: String,
    premium: u64,
    protection_low: u64,
    protection_high: u64,
    created_at: u64,
}

/// Emitted when a hedge is settled
public struct HedgeSettled has copy, drop {
    receipt_id: ID,
    owner: address,
    pnl_status: u8,
    settled_at: u64,
    premium: u64,
}

// ─── Public Functions ───

/// Create a new hedge receipt. Records the treasury's protection position.
public fun create_hedge(
    owner: address,
    exposure: u64,
    exposure_coin: vector<u8>,
    hedge_market: vector<u8>,
    premium: u64,
    protection_low: u64,
    protection_high: u64,
    ctx: &mut TxContext,
): HedgeReceipt {
    assert!(exposure > 0, EZeroExposure);
    assert!(premium > 0, EZeroPremium);
    assert!(protection_low < protection_high, EInvalidProtectionRange);

    let created_at = tx_context::epoch_timestamp_ms(ctx);
    let receipt = HedgeReceipt {
        id: object::new(ctx),
        owner,
        exposure,
        exposure_coin: string::utf8(exposure_coin),
        hedge_market: string::utf8(hedge_market),
        premium,
        protection_low,
        protection_high,
        pnl_status: STATUS_ACTIVE,
        created_at,
        settled_at: 0,
    };

    sui::event::emit(HedgeCreated {
        receipt_id: object::id(&receipt),
        owner,
        exposure,
        exposure_coin: string::utf8(exposure_coin),
        hedge_market: string::utf8(hedge_market),
        premium,
        protection_low,
        protection_high,
        created_at,
    });

    receipt
}

/// Settle a hedge receipt, updating its PnL status and recording settlement time.
public fun settle_hedge(
    receipt: &mut HedgeReceipt,
    is_in_the_money: bool,
    ctx: &mut TxContext,
) {
    assert!(receipt.pnl_status == STATUS_ACTIVE, EAlreadySettled);

    let settled_at = tx_context::epoch_timestamp_ms(ctx);

    receipt.pnl_status = if (is_in_the_money) {
        STATUS_IN_THE_MONEY
    } else {
        STATUS_OUT_OF_THE_MONEY
    };
    receipt.settled_at = settled_at;

    sui::event::emit(HedgeSettled {
        receipt_id: object::id(receipt),
        owner: receipt.owner,
        pnl_status: receipt.pnl_status,
        settled_at,
        premium: receipt.premium,
    });
}

/// Read the current status of a hedge receipt.
public fun status(receipt: &HedgeReceipt): u8 {
    receipt.pnl_status
}

/// Transfer a hedge receipt to its owner.
public fun transfer_to_owner(receipt: HedgeReceipt, owner: address) {
    transfer::public_transfer(receipt, owner);
}

// ─── Tests ───

#[test_only]
use sui::test_scenario as ts;

#[test_only]
fun destroy_receipt(receipt: HedgeReceipt) {
    let HedgeReceipt {
        id,
        owner: _,
        exposure: _,
        exposure_coin: _,
        hedge_market: _,
        premium: _,
        protection_low: _,
        protection_high: _,
        pnl_status: _,
        created_at: _,
        settled_at: _,
    } = receipt;
    sui::object::delete(id);
}

#[test]
fun test_create_and_settle() {
    let owner = @0xA;
    let mut scenario = ts::begin(owner);
    let ctx = ts::ctx(&mut scenario);

    let mut receipt = create_hedge(
        owner,
        100_000_000_000,
        b"SUI",
        b"predict_sui_usd",
        1_000_000_000,
        50_000,
        150_000,
        ctx,
    );

    assert!(status(&receipt) == STATUS_ACTIVE, 0);

    ts::next_tx(&mut scenario, owner);
    let ctx = ts::ctx(&mut scenario);

    settle_hedge(&mut receipt, true, ctx);
    assert!(status(&receipt) == STATUS_IN_THE_MONEY, 1);

    destroy_receipt(receipt);
    ts::end(scenario);
}


