/* Index contract sizes by expiry, and expiry days. Read 1 January 2027.
   NSE, circular NSE/FAOP/70616 of 3 October 2025, and the list in force on 31 December 2026: https://www.myalgomate.com/tools/fno-lot-sizes
   BSE, notice 20260930-58: SENSEX becomes 25 from the January 2027 expiry.
   Lot sizes of single shares change often. They are read from the NewBrdLotQty column of the exchange's daily file. */
export const INDICES = {
  "NSE:NIFTY": { name: "NIFTY 50", exchange: "NSE", day: 2, weekly: true, lots: [{ from: "2026-01-01", lot: 65 }] },
  "NSE:BANKNIFTY": { name: "BANK NIFTY", exchange: "NSE", day: 2, weekly: false, lots: [{ from: "2026-01-01", lot: 30 }] },
  "NSE:FINNIFTY": { name: "FIN NIFTY", exchange: "NSE", day: 2, weekly: false, lots: [{ from: "2026-01-01", lot: 60 }] },
  "NSE:MIDCPNIFTY": { name: "MIDCAP NIFTY", exchange: "NSE", day: 2, weekly: false, lots: [{ from: "2026-01-01", lot: 120 }] },
  "NSE:NIFTYNXT50": { name: "NIFTY NEXT 50", exchange: "NSE", day: 2, weekly: false, lots: [{ from: "2026-01-01", lot: 25 }] },
  "BSE:SENSEX": { name: "SENSEX", exchange: "BSE", day: 4, weekly: true, lots: [{ from: "2026-01-01", lot: 20 }, { from: "2027-01-01", lot: 25 }] },
  "BSE:BANKEX": { name: "BANKEX", exchange: "BSE", day: 4, weekly: false, lots: [{ from: "2026-01-01", lot: 30 }] },
  "BSE:SENSEX50": { name: "SENSEX 50", exchange: "BSE", day: 4, weekly: false, lots: [{ from: "2026-01-01", lot: 75 }] },
};
/* Trading in index contracts stops at 3:30 pm on their last day. */
export const CLOSE = "T15:30:00+05:30";
/* Starting interest rate for option values, close to the RBI floor rate of 5.75%. Can be changed on the page. */
export const RATE_PCT = 5.75;
