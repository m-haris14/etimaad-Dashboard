import React, { useState } from "react";

const RejectPopup = ({ isOpen, onClose, onConfirm }) => {
  const [reason, setReason] = useState("");

  const handleConfirm = () => {
    if (!reason.trim()) {
      alert("Please enter a reason for rejection!");
      return;
    }
    onConfirm(reason);
    setReason("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-40 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[400px] border border-stone-500">
        <h2 className="text-lg font-semibold mb-3">Reject Leave Request</h2>
        <p className="text-sm text-gray-600 mb-3">
          Please provide a reason for rejecting this leave request.
        </p>
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={3}
          placeholder="Enter rejection reason..."
          className="border w-full p-2 rounded mb-4"
        />
        <div className="flex justify-end gap-3">
          <button
            onClick={() => {
              setReason("");
              onClose();
            }}
            className="bg-gray-300 px-4 py-2 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="bg-red-600 text-white px-4 py-2 rounded"
          >
            Confirm Reject
          </button>
        </div>
      </div>
    </div>
  );
};

export default RejectPopup;
