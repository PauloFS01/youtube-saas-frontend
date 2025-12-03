export default function Newlist() {
  return (
    <>
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
        <div className="w-full max-w-lg rounded-xl bg-[#232c35] p-6 shadow-2xl">
          <h2 className="text-xl font-bold text-white">Save New Playlist</h2>
          <form className="mt-6 space-y-6">
            <div>
              <label className="text-sm font-medium text-white/90">Title</label>
              <input
                className="mt-2 block w-full rounded-md border-transparent bg-[#2b3640] px-4 py-2.5 text-white placeholder:text-[#6f8396] focus:border-[#dce8f3] focus:ring-0"
                id="title"
                placeholder="e.g. My Favorite Articles"
                type="text"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-white/90">
                Address
              </label>
              <input
                className="mt-2 block w-full rounded-md border-transparent bg-[#2b3640] px-4 py-2.5 text-white placeholder:text-[#6f8396] focus:border-[#dce8f3] focus:ring-0"
                id="address"
                placeholder="e.g. user/my-favorite-articles"
                type="text"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-white/90">Topic</label>
              <input
                className="mt-2 block w-full rounded-md border-transparent bg-[#2b3640] px-4 py-2.5 text-white placeholder:text-[#6f8396] focus:border-[#dce8f3] focus:ring-0"
                id="topic"
                placeholder="e.g. Tech"
                type="text"
              />
            </div>
            <div className="flex justify-end gap-4 pt-4">
              <button
                className="flex items-center justify-center rounded-full bg-[#3d4d5c] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#4a5a6a]"
                type="button"
              >
                Cancel
              </button>
              <button
                className="flex items-center justify-center rounded-full bg-[#dce8f3] px-6 py-2.5 text-sm font-bold text-[#141a1f] transition-colors hover:bg-white"
                type="submit"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
