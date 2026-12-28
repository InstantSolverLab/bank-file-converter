# Bank file converter

Convert bank downloads between **QFX, OFX, QBO, QIF and CSV**, free, in your own browser. Your bank files are never uploaded.

### [Open the converter](https://instantsolverlab.github.io/bank-file-converter/)

There is nothing to install and no account to create.

## What it does

- **Converts** any of the five formats to any other.
- **Joins files** for the same account and leaves out repeated transactions.
- **Reads CSV columns for you**, and lets you correct anything it gets wrong.
- **Checks amounts** against the running balance, if your CSV has one.
- **Tidies up:** edit payees and memos, find and replace, leave out transactions, reverse signs, undo.
- **Filters by date** before you save.

## How to use it

1. Download your transactions from your bank as CSV, OFX, QFX, QBO or QIF.
2. Open the converter and drop the files onto the page. Several at once is fine.
3. For a CSV, check the columns and type in your account number. Use the same number every time, because that is how files for one account are joined.
4. Review the transactions. If a closing balance is available, compare the opening balance shown with your bank statement.
5. Choose a format and save.

## Which format to choose

| Format | Use it for |
| --- | --- |
| QBO | QuickBooks Desktop or Online |
| QFX | Quicken |
| OFX | Xero, GnuCash, Sage, MYOB and most others |
| QIF | Older versions of Quicken and other software |
| CSV | Excel, Google Sheets and other spreadsheets, with ready-made layouts for QuickBooks Online and Xero |

**QBO and QFX need an Intuit bank ID.** QuickBooks and Quicken only accept files that carry the ID of a bank they know. Choose **Copy it from a file** and pick any QBO or QFX file your bank has given you.

## Use it without internet

Open the page once while online. After that, it opens in the same browser without a connection. Bookmark the page after it loads so that you return to the exact address.

Clearing your browser data removes the saved copy, and private windows don't keep one. Opening the page online again restores it.

You can also download `index.html` from this repository and open it directly on your computer.

## Privacy

- Files are read and converted on your device. The page's security policy blocks it from sending data over the network.
- Transactions are held only while the page is open, so save your file before you close it.
- For CSV files, your browser remembers the column layout and settings, **including the account number you typed**. On a shared computer, use a private window or clear the site's data afterwards.
- `sw.js` keeps the page available offline. It only fetches the page itself and its manifest, and never handles your bank files.

## What it can't do

- Read PDF statements. Download a CSV, OFX, QFX or QBO file instead.
- Read Excel files. Save them as CSV first.
- Convert investment buys, sells and holdings.

Always check the results against your bank statement after importing them into your accounting software.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole tool in one file |
| `sw.js` | Lets the page open without internet |
| `bank-file-converter.webmanifest` | Lets people install the page as an app |

To host your own copy, put all three files in the same folder on any HTTPS website. There is no build step and no server code.

## Reporting a problem

[Open an issue](https://github.com/InstantSolverLab/bank-file-converter/issues) and say which format you started with, which one you chose, and what happened. **Issues are public, so never attach a real bank file.** Use made-up transactions instead.

## Licence

[MIT](LICENSE). The page also includes [Preact](https://github.com/preactjs/preact) (MIT), [htm](https://github.com/developit/htm) (Apache 2.0) and the [Archivo](https://github.com/Omnibus-Type/Archivo) typeface (SIL Open Font License 1.1). Their full licences are inside `index.html`.

QuickBooks, Quicken, Xero and other product names are trademarks of their owners, who have no connection with this tool.
