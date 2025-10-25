import {
  Calendar,
  Copy,
  Eye,
  PencilLine,
  Trash2,
  X,
  Share2,
  Download,
} from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
    toast.success("Paste deleted", { position: "top-right" });
  };

  const handleExport = (paste) => {
    const blob = new Blob([paste.content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${paste.title || "untitled"}.txt`;
    link.click();
  };

  const handleShare = (id) => {
    const link = `${window.location.origin}/pastes/${id}`;
    navigator.clipboard.writeText(link);
    toast.success("Link copied to clipboard", { position: "top-right" });
  };

  const filteredPastes = pastes.filter(
    (paste) =>
      paste.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      paste.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <div className="flex flex-col gap-y-6">
        {/* Search Bar */}
        <div className="w-full flex items-center gap-3 px-4 py-2 rounded-md border border-gray-300 shadow-sm bg-white">
          <input
            type="search"
            placeholder="Search by title or content..."
            className="flex-1 bg-transparent focus:outline-none text-gray-800"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="text-gray-500 hover:text-red-500 transition"
              title="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Paste List */}
        <div className="flex flex-col border border-gray-300 py-4 rounded-lg bg-white shadow-md">
          <div className="px-4 flex justify-between items-center border-b pb-4">
            <h2 className="text-3xl font-bold text-gray-800">All Pastes</h2>
            <span className="text-sm text-gray-500">
              Total: {filteredPastes.length}
            </span>
          </div>

          <div className="w-full px-4 pt-4 flex flex-col gap-y-5">
            {filteredPastes.length > 0 ? (
              filteredPastes.map((paste) => (
                <div
                  key={paste?._id}
                  className="border border-gray-200 w-full flex flex-col sm:flex-row justify-between gap-4 p-4 rounded-md hover:shadow-sm transition"
                >
                  {/* Title + Content */}
                  <div className="sm:w-[55%] flex flex-col space-y-2">
                    <p className="text-2xl font-semibold text-gray-800">
                      {paste?.title}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {paste?.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-y-3 sm:items-end">
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <a href={`/?pasteId=${paste?._id}`}>
                        <button
                          className="p-2 rounded-md border hover:border-blue-500 group transition"
                          title="Edit"
                        >
                          <PencilLine
                            className="text-gray-700 group-hover:text-blue-500"
                            size={20}
                          />
                        </button>
                      </a>

                      <button
                        className="p-2 rounded-md border hover:border-pink-500 group transition"
                        onClick={() => handleDelete(paste?._id)}
                        title="Delete"
                      >
                        <Trash2
                          className="text-gray-700 group-hover:text-pink-500"
                          size={20}
                        />
                      </button>

                      <a
                        href={`/pastes/${paste?._id}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <button
                          className="p-2 rounded-md border hover:border-orange-500 group transition"
                          title="View"
                        >
                          <Eye
                            className="text-gray-700 group-hover:text-orange-500"
                            size={20}
                          />
                        </button>
                      </a>

                      <button
                        className="p-2 rounded-md border hover:border-green-500 group transition"
                        onClick={() => {
                          navigator.clipboard.writeText(paste?.content);
                          toast.success("Copied to Clipboard", {
                            position: "top-right",
                          });
                        }}
                        title="Copy"
                      >
                        <Copy
                          className="text-gray-700 group-hover:text-green-500"
                          size={20}
                        />
                      </button>

                      <button
                        className="p-2 rounded-md border hover:border-purple-500 group transition"
                        onClick={() => handleShare(paste?._id)}
                        title="Share Link"
                      >
                        <Share2
                          className="text-gray-700 group-hover:text-purple-500"
                          size={20}
                        />
                      </button>

                      <button
                        className="p-2 rounded-md border hover:border-gray-500 group transition"
                        onClick={() => handleExport(paste)}
                        title="Export as .txt"
                      >
                        <Download
                          className="text-gray-700 group-hover:text-gray-900"
                          size={20}
                        />
                      </button>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Calendar size={18} />
                      {FormatDate(paste?.createdAt)}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-xl text-center text-gray-500 py-10">
                No pastes found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paste;