import { Copy, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updatePastes } from "../redux/pasteSlice";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [value, setValue] = useState("");
  const [title, setTitle] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const createPaste = () => {
    const paste = {
      title,
      content: value,
      _id:
        pasteId ||
        Date.now().toString(36) + Math.random().toString(36).substring(2),
      createdAt: new Date().toISOString(),
    };

    if (pasteId) {
      dispatch(updatePastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  };

  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
  };

  useEffect(() => {
    if (pasteId) {
      const paste = pastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, pastes]);

  return (
    <div className="w-full h-full py-10 max-w-[1200px] mx-auto px-5 lg:px-0">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">📝 Create & Share Your Paste</h1>

      <div className="flex flex-col gap-y-6 items-start">
        {/* Title + Buttons */}
        <div className="w-full flex flex-wrap gap-4 justify-between items-center">
          <input
            type="text"
            placeholder="Enter a title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 min-w-[200px] text-black border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          />

          <div className="flex gap-3">
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md px-4 py-2 transition"
              onClick={createPaste}
            >
              {pasteId ? "Update Paste" : "Create My Paste"}
            </button>

            {pasteId && (
              <button
                className="bg-gray-700 hover:bg-gray-800 text-white rounded-md px-3 py-2 transition"
                onClick={resetPaste}
                title="Create New Paste"
              >
                <PlusCircle size={20} />
              </button>
            )}
          </div>
        </div>

        {/* Paste Editor */}
        <div className="w-full bg-white border border-gray-300 rounded-lg shadow-lg overflow-hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-2 bg-gray-100 border-b">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="w-3 h-3 bg-yellow-400 rounded-full" />
              <span className="w-3 h-3 bg-green-500 rounded-full" />
            </div>
            <button
              className="text-gray-600 hover:text-blue-600 transition"
              onClick={() => {
                navigator.clipboard.writeText(value);
                toast.success("Copied to Clipboard", { position: "top-right" });
              }}
            >
              <Copy size={20} />
            </button>
          </div>

          {/* Textarea */}
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Write your content here..."
            className="w-full p-4 text-gray-800 text-base focus:outline-none resize-none"
            style={{ caretColor: "#000" }}
            rows={20}
          />
        </div>
      </div>
    </div>
  );
};

export default Home;