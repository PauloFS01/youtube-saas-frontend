import List from "@/components/lists";
import AddLIst from "@/components/addlist";

interface ListOfItems {
  id: string;
  title: string;
  description: string;
  items: ItemsList[];
}

interface ItemsList {
  id: string;
  title: string;
  description: string;
  date: string;
}

async function getPlaylists() {
  const res = await fetch("http://localhost:3000/api/playlists", {
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error("Failed to fetch playlists");
  }
  return res.json();
}

export default async function My_list() {
  const listsOfItems: ListOfItems[] = await getPlaylists();

  return (
    <>
      <div className="relative flex size-full min-h-screen flex-col bg-[#141a1f] dark group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              {/** list begins here */}
              {listsOfItems.map((list) => (
                <List
                  key={list.id}
                  items={list.items}
                  title={list.title}
                  description={list.description}
                />
              ))}
              {/** add new lis button here! */}
            </div>
          </div>
          {/* <AddLIst /> */}
        </div>
        <button className="fixed bottom-4 right-4 z-50 flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-5 bg-[#dce8f3] text-[#141a1f] text-base font-bold leading-normal tracking-[0.015em] min-w-0 gap-4 pl-4 pr-6">
          <div
            className="text-[#141a1f]"
            data-icon="Plus"
            data-size="24px"
            data-weight="regular"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24px"
              height="24px"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <path d="M224,128a8,8,0,0,1-8,8H136v80a8,8,0,0,1-16,0V136H40a8,8,0,0,1,0-16h80V40a8,8,0,0,1,16,0v80h80A8,8,0,0,1,224,128Z"></path>
            </svg>
          </div>
          <span className="truncate">Generate Content</span>
        </button>
      </div>
    </>
  );
}
