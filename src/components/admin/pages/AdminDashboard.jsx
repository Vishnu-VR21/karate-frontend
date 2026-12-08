import React from "react";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-full items-center justify-center">
      <div className="text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-[#a92129]">
          Goju Ryu Okinawa
        </p>
        <h1 className="font-serif text-4xl text-[#181715] sm:text-5xl">
          Welcome to the
          <br />
          <span className="italic text-[#a92129]">Admin Dashboard</span>
        </h1>
        <p className="mt-5 text-sm tracking-wide text-[#181715]/55 sm:text-base">
          Manage and maintain all website content from one place.
        </p>
      </div>
    </div>
  );
}
