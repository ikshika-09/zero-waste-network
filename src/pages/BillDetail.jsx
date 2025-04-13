import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaReceipt, FaArrowLeft } from "react-icons/fa";

const BillDetail = () => {
  const { id } = useParams();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    const fetchBill = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/bills/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setBill(res.data);
      } catch (err) {
        console.error("Error fetching bill:", err);
      }
    };
    fetchBill();
  }, [id]);

  if (!bill)
    return (
      <p className="text-center mt-10 text-light animate-pulse">
        Loading Bill Details...
      </p>
    );

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="max-w-2xl mx-auto py-12 px-6 animate-fade-in">
      <div className="bg-dark-light rounded-xl shadow-xl border border-dark p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-green-300 flex justify-center items-center gap-2">
            <FaReceipt /> Bill Details
          </h2>
          <p className="text-light-medium text-sm mt-1">Pickup Reference: #{bill._id}</p>
        </div>

        <div className="space-y-4 text-sm text-light">
          <div className="grid grid-cols-2 gap-4">
            <p>
              <span className="font-semibold text-light-medium">Waste Type:</span>{" "}
              {bill.wasteType}
            </p>
            <p>
              <span className="font-semibold text-light-medium">Quantity:</span>{" "}
              {bill.quantity}
            </p>
            <p>
              <span className="font-semibold text-light-medium">Pickup Date:</span>{" "}
              {formatDate(bill.pickupDate)}
            </p>
            <p>
              <span className="font-semibold text-light-medium">Pickup Time:</span>{" "}
              {bill.pickupTime}
            </p>
          </div>

          <p>
            <span className="font-semibold text-light-medium">Contact Number:</span>{" "}
            {bill.phone}
          </p>
          <p>
            <span className="font-semibold text-light-medium">Address:</span>{" "}
            {bill.address}
          </p>
          {bill.wasteDesc && (
            <p>
              <span className="font-semibold text-light-medium">Notes:</span>{" "}
              {bill.wasteDesc}
            </p>
          )}
          <p className="text-lg font-semibold text-green-400 mt-4">
            Estimated Bill: ₹{bill.estimatedPrice}
          </p>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/bills"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-md transition-colors shadow focus:outline-none"
          >
            <FaArrowLeft /> Back to Bills
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BillDetail;
