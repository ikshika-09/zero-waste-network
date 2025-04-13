import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaFileInvoiceDollar, FaClock } from "react-icons/fa";

const Bills = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    const fetchBills = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/bills`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setBills(res.data);
      } catch (err) {
        console.error("Error fetching bills:", err);
      }
    };

    fetchBills();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-14 px-6 animate-fade-in">
      <div className="bg-dark-light p-8 rounded-2xl shadow-lg border border-dark">
        <h2 className="text-3xl font-bold text-center text-green-300 mb-8">
          <FaFileInvoiceDollar className="inline mr-2" />
          Your Previous Bills
        </h2>

        {bills.length === 0 ? (
          <div className="text-center text-light-medium py-10">
            <FaClock className="mx-auto mb-4 text-3xl text-light-medium animate-pulse" />
            <p>No bills found. Looks like you're just getting started!</p>
          </div>
        ) : (
          <ul className="space-y-4">
            {bills.map((bill) => (
              <li
                key={bill._id}
                className="bg-dark p-5 rounded-lg border border-gray-700 hover:border-primary/50 hover:shadow-md transition-all"
              >
                <Link
                  to={`/bills/${bill._id}`}
                  className="text-lg text-primary font-semibold hover:underline transition"
                >
                  📄 Bill ID: <span className="text-white">#{bill._id}</span>
                </Link>
                <p className="text-sm text-light-medium mt-1">
                  Waste Type: <span className="text-light">{bill.wasteType}</span> |{" "}
                  Date:{" "}
                  <span className="text-light">
                    {new Date(bill.pickupDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Bills;
