
import EmojiPicker from "emoji-picker-react";
import { LuImage, LuX } from "react-icons/lu";
import { useState } from "react";

const EmojiPickerPopup = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        className="cursor-pointer flex flex-col items-center gap-1"
        onClick={() => setIsOpen(true)}
      >
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl overflow-hidden border">
          {icon ? (
            <img src={icon} alt="Icon" className="w-full h-full object-cover" />
          ) : (
            <LuImage className="text-gray-500" />
          )}
        </div>
        <p className="text-sm text-gray-600">{icon ? "Change Icon" : "Pick Icon"}</p>
      </div>

      {isOpen && (
        <div className="absolute z-50 top-0 left-0 bg-white border rounded-xl shadow-lg p-4 mt-16">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-gray-700"
            onClick={() => setIsOpen(false)}
          >
            <LuX />
          </button>

          <EmojiPicker
            open={isOpen}
            onEmojiClick={(emoji) => {
              onSelect(emoji?.imageUrl || "");
              setIsOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;
