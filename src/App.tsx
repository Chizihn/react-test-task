import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faBank,
  faBullseye,
  faBuildingColumns,
  faChevronRight,
  faCircleCheck,
  faClock,
  faCreditCard,
  faReceipt,
  faShop,
} from "@fortawesome/free-solid-svg-icons";
import { faApple } from "@fortawesome/free-brands-svg-icons";
import transactionsData from "./data/transactions.json";
import "./App.css";

type TransactionType = "Payment" | "Credit";

type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  pending: boolean;
  authorizedUser: string | null;
  cardName: string;
  status: "Approved" | "Pending";
  location: string;
};

const MAX_CARD_LIMIT = 1500;
const DARK_ICON_COLORS = [
  "#2F3C4F",
  "#344C3D",
  "#3A334D",
  "#4B3D31",
  "#233A49",
  "#493841",
];

const transactions = transactionsData as Transaction[];

function getSeasonStartDate(today: Date): Date {
  const month = today.getMonth();
  const year = today.getFullYear();

  if (month >= 2 && month <= 4) {
    return new Date(year, 2, 1);
  }

  if (month >= 5 && month <= 7) {
    return new Date(year, 5, 1);
  }

  if (month >= 8 && month <= 10) {
    return new Date(year, 8, 1);
  }

  if (month === 11) {
    return new Date(year, 11, 1);
  }

  return new Date(year - 1, 11, 1);
}

function calculateDailyPoints(today = new Date()): number {
  const seasonStart = getSeasonStartDate(today);
  const dayIndex =
    Math.floor((today.getTime() - seasonStart.getTime()) / 86400000) + 1;

  if (dayIndex <= 1) {
    return 2;
  }

  if (dayIndex === 2) {
    return 3;
  }

  let dayBeforePrevious = 2;
  let previousDay = 3;

  for (let day = 3; day <= dayIndex; day += 1) {
    const currentDay = Math.round(dayBeforePrevious + previousDay * 0.6);
    dayBeforePrevious = previousDay;
    previousDay = currentDay;
  }

  return previousDay;
}

function formatPoints(points: number): string {
  if (points > 1000) {
    return `${Math.round(points / 1000)}K`;
  }

  return points.toString();
}

function formatAmount(amount: number, type: TransactionType): string {
  const formatted = Math.abs(amount).toFixed(2);
  return type === "Payment" ? `+$${formatted}` : `$${formatted}`;
}

function formatTransactionDate(dateString: string): string {
  const transactionDate = new Date(dateString);
  const now = new Date();

  const txDateOnly = new Date(
    transactionDate.getFullYear(),
    transactionDate.getMonth(),
    transactionDate.getDate(),
  );
  const nowDateOnly = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );
  const diffDays = Math.floor(
    (nowDateOnly.getTime() - txDateOnly.getTime()) / 86400000,
  );

  if (diffDays >= 0 && diffDays <= 6) {
    return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(
      transactionDate,
    );
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "2-digit",
  }).format(transactionDate);
}

function getTransactionIcon(name: string, type: TransactionType) {
  const normalizedName = name.toLowerCase();

  if (type === "Payment") {
    return faBuildingColumns;
  }

  if (normalizedName.includes("apple")) {
    return faApple;
  }

  if (normalizedName.includes("target")) {
    return faBullseye;
  }

  if (normalizedName.includes("ikea")) {
    return faShop;
  }

  return faReceipt;
}

function App() {
  const [selectedTransactionId, setSelectedTransactionId] = useState<
    string | null
  >(null);

  const cardBalance = useMemo(() => {
    const min = 10;
    const max = 1490;
    const amount = Math.random() * (max - min) + min;
    return Number(amount.toFixed(2));
  }, []);

  const availableLimit = useMemo(
    () => Number((MAX_CARD_LIMIT - cardBalance).toFixed(2)),
    [cardBalance],
  );
  const dailyPoints = useMemo(() => calculateDailyPoints(), []);

  const selectedTransaction = useMemo(
    () =>
      transactions.find(
        (transaction) => transaction.id === selectedTransactionId,
      ) ?? null,
    [selectedTransactionId],
  );

  if (selectedTransaction) {
    return (
      <main className="phone-shell">
        <div className="screen detail-screen">
          <button
            className="back-button"
            type="button"
            onClick={() => setSelectedTransactionId(null)}
            aria-label="Back to transactions"
          >
            <FontAwesomeIcon icon={faArrowLeft} />
          </button>

          <section className="detail-header">
            <p className="detail-amount">
              {formatAmount(
                selectedTransaction.amount,
                selectedTransaction.type,
              )}
            </p>
            <p className="detail-name">{selectedTransaction.name}</p>
            <p className="detail-date">
              {new Intl.DateTimeFormat("en-US", {
                month: "numeric",
                day: "numeric",
                year: "2-digit",
                hour: "numeric",
                minute: "2-digit",
              }).format(new Date(selectedTransaction.date))}
            </p>
          </section>

          <section className="detail-card">
            <div className="detail-row strong">
              <span>Status: {selectedTransaction.status}</span>
              <FontAwesomeIcon
                icon={
                  selectedTransaction.status === "Approved"
                    ? faCircleCheck
                    : faClock
                }
                className="status-icon"
              />
            </div>
            <div className="detail-row muted">
              <span>{selectedTransaction.cardName}</span>
            </div>
            <div className="detail-divider" />
            <div className="detail-row">
              <span>Type</span>
              <span>{selectedTransaction.type}</span>
            </div>
            <div className="detail-row">
              <span>Total</span>
              <strong>
                {formatAmount(
                  selectedTransaction.amount,
                  selectedTransaction.type,
                )}
              </strong>
            </div>
            <div className="detail-row">
              <span>Description</span>
              <span className="detail-right">
                {selectedTransaction.description}
              </span>
            </div>
            <div className="detail-row">
              <span>Location</span>
              <span className="detail-right">
                {selectedTransaction.location}
              </span>
            </div>
            <div className="detail-row">
              <span>Authorized User</span>
              <span>
                {selectedTransaction.authorizedUser ?? "Primary cardholder"}
              </span>
            </div>
            <div className="detail-row">
              <span>Pending</span>
              <span>{selectedTransaction.pending ? "Yes" : "No"}</span>
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="phone-shell">
      <div className="screen">
        <section className="summary-grid">
          <article className="summary-card">
            <p className="summary-label">Card Balance</p>
            <p className="summary-value">${cardBalance.toFixed(2)}</p>
            <p className="summary-subtitle">
              ${availableLimit.toFixed(2)} Available
            </p>
          </article>

          <article className="summary-card large">
            <p className="summary-label">No Payment Due</p>
            <p className="summary-subtitle payment-copy">
              You&apos;ve paid your balance.
            </p>
            <div className="payment-badge">
              <FontAwesomeIcon icon={faCircleCheck} />
            </div>
          </article>

          <article className="summary-card">
            <p className="summary-label">Daily Points</p>
            <p className="summary-points">{formatPoints(dailyPoints)}</p>
          </article>
        </section>

        <section className="transactions-section">
          <h1>Latest Transactions</h1>

          <ul className="transaction-list">
            {transactions.slice(0, 10).map((transaction, index) => (
              <li key={transaction.id}>
                <button
                  type="button"
                  className="transaction-item"
                  onClick={() => setSelectedTransactionId(transaction.id)}
                >
                  <div
                    className="transaction-icon"
                    style={{
                      backgroundColor:
                        DARK_ICON_COLORS[index % DARK_ICON_COLORS.length],
                    }}
                  >
                    <FontAwesomeIcon
                      icon={getTransactionIcon(
                        transaction.name,
                        transaction.type,
                      )}
                    />
                  </div>

                  <div className="transaction-main">
                    <div className="transaction-top-row">
                      <p className="transaction-name">{transaction.name}</p>
                    </div>

                    <p className="transaction-description">
                      {transaction.pending ? "Pending - " : ""}
                      {transaction.description}
                    </p>

                    <p className="transaction-meta">
                      {transaction.authorizedUser
                        ? `${transaction.authorizedUser} - `
                        : ""}
                      {formatTransactionDate(transaction.date)}
                    </p>
                  </div>

                  <div className="transaction-side">
                    <p className="transaction-amount">
                      {formatAmount(transaction.amount, transaction.type)}
                    </p>

                    <div className="transaction-tail">
                      <FontAwesomeIcon icon={faChevronRight} />
                      <span className="transaction-type">
                        <FontAwesomeIcon
                          icon={
                            transaction.type === "Payment"
                              ? faBank
                              : faCreditCard
                          }
                          className="tiny-icon"
                        />
                        {transaction.type}
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}

export default App;
