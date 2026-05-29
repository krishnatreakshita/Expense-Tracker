
/*import React from "react";
import moment from "moment";
import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from "../Cards/TransactionInfoCard";

const ExpenseTransactions = ({ transactions, onSeeMore }) => {
  // Debug log to see incoming data
  console.log("Expense Transactions:", transactions);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expenses</h5>

        <button className="card-btn flex items-center gap-1" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6 space-y-2">
        {transactions && transactions.length > 0 ? (
          transactions.map((expense) => (
            <TransactionInfoCard
              key={expense._id}
              title={expense.category} // this should be "Rent" if it's passed correctly
              icon={expense.icon}
              date={moment(expense.date).format("Do MMM YYYY")}
              amount={expense.amount}
              type="expense"
              hideDeleteBtn
            />
          ))
        ) : (
          <p className="text-sm text-gray-500">No expense transactions available.</p>
        )}
      </div>
    </div>
  );
};

export default ExpenseTransactions;*/
import React, { useEffect } from "react";
import moment from "moment";
import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from "../Cards/TransactionInfoCard";

const ExpenseTransactions = ({ transactions, onSeeMore }) => {
  // Log only when transactions change
  useEffect(() => {
    if (transactions && transactions.length > 0) {
      console.log("Sample transaction:", transactions[0]);
    } else {
      console.log("No expense transactions found.");
    }
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg font-semibold">Expenses</h5>
        <button className="card-btn flex items-center gap-1" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6 space-y-2">
        {transactions && transactions.length > 0 ? (
          transactions.map((expense) => (
            <TransactionInfoCard
              key={expense._id}
              title={expense.category || "Unknown"}
              icon={expense.icon || null}
              date={moment(expense.date).format("Do MMM YYYY")}
              amount={expense.amount}
              type="expense"
              hideDeleteBtn
            />
          ))
        ) : (
          <div className="text-center py-6 text-gray-500">
            No expense transactions available.
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseTransactions;
