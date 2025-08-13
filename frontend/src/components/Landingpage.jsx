import Navbar from "./Navbar";
import { useState } from "react";

const Landingpage = () => {
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleOpenUpload = () => {
    setIsUploadOpen(true);
  };

  const handleCloseUpload = () => {
    setIsUploadOpen(false);
    setSelectedFile(null);
  };

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0] ? event.target.files[0] : null;
    setSelectedFile(file);
  };

  const handleUpload = (event) => {
    event.preventDefault();
    if (!selectedFile) return;
    // Placeholder for actual upload integration.
    // Close the modal after selecting a file.
    setIsUploadOpen(false);
  };
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-900 via-blue-900 to-gray-900 text-white font-sans">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center text-center mt-20 px-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Financial Future for Global
          <br /> Digital Professionals
        </h1>
        <p className="mt-4 text-gray-300 max-w-xl">
          Finansi is the platform that helps leading tech companies store, move,
          and lend money. Unlock new revenue streams and delight your customers.
        </p>

        {/* Buttons */}
        <div className="flex space-x-4 mt-8">
          <button className="bg-lime-400 text-black font-medium px-6 py-3 rounded-full hover:bg-lime-300">
            Get Started →
          </button>
          <button
            className="bg-gray-800 text-gray-200 px-6 py-3 rounded-full hover:bg-gray-700"
            onClick={handleOpenUpload}
          >
            Read Documentation
          </button>
        </div>
      </div>

      {isUploadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
          <div className="bg-gray-900 text-white w-full max-w-md mx-4 rounded-xl shadow-xl border border-gray-700">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold">Upload a document</h3>
              <button
                aria-label="Close upload"
                className="text-gray-300 hover:text-white"
                onClick={handleCloseUpload}
              >
                ✕
              </button>
            </div>
            <form className="px-6 py-5 space-y-4" onSubmit={handleUpload}>
              <p className="text-sm text-gray-300">
                Accepts: <span className="font-medium">.xlsx, .xls, .pdf, .docx</span>
              </p>
              <input
                type="file"
                onChange={handleFileChange}
                accept=".xlsx,.xls,.pdf,.docx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/pdf,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                className="block w-full text-sm text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-lime-400 file:text-black hover:file:bg-lime-300"
              />
              {selectedFile && (
                <div className="text-xs text-gray-400">
                  Selected: <span className="text-gray-200">{selectedFile.name}</span>
                </div>
              )}
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCloseUpload}
                  className="px-4 py-2 rounded-md bg-gray-800 text-gray-200 hover:bg-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!selectedFile}
                  className="px-4 py-2 rounded-md bg-lime-400 text-black font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-lime-300"
                >
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Landingpage;
