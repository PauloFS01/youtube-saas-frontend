import React from "react";

  export default function my_list() {
    return (
        <>
            <div
                className="relative flex size-full min-h-screen flex-col bg-[#151122] dark group/design-root overflow-x-hidden">
                <div className="layout-container flex h-full grow flex-col">
                    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#2d2447] px-10 py-3">
                    <div className="flex items-center gap-4 text-white">
                        <div className="size-4">
                        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path fillRule="evenodd" clipRule="evenodd" d="M24 4H42V17.3333V30.6667H24V44H6V30.6667V17.3333H24V4Z" fill="currentColor"></path>
                        </svg>
                        </div>
                        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">ContentApp</h2>
                    </div>
                    <div className="flex flex-1 justify-end gap-8">
                        <div className="flex items-center gap-9"><a className="text-white text-sm font-medium leading-normal" href="#">My Lists</a></div>
                        <div
                        className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10"
                        ></div>
                    </div>
                    </header>
                    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
                        <div className="layout-content-container flex flex-col w-80">
                            <div className="flex h-full min-h-[700px] flex-col justify-between bg-[#151122] p-4">
                            <div className="flex flex-col gap-4">
                                <h1 className="text-white text-base font-medium leading-normal">ContentApp</h1>
                                <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#2d2447]">
                                    <div className="text-white" data-icon="Plus" data-size="24px" data-weight="fill">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                                        <path
                                        d="M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM184,136H136v48a8,8,0,0,1-16,0V136H72a8,8,0,0,1,0-16h48V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"
                                        ></path>
                                    </svg>
                                    </div>
                                    <p className="text-white text-sm font-medium leading-normal">New List</p>
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2">
                                    <div className="text-white" data-icon="Gear" data-size="24px" data-weight="regular">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                                        <path
                                        d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z"
                                        ></path>
                                    </svg>
                                    </div>
                                    <p className="text-white text-sm font-medium leading-normal">Settings</p>
                                </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="flex items-center gap-3 px-3 py-2">
                                <div className="text-white" data-icon="User" data-size="24px" data-weight="regular">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                                    <path
                                        d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"
                                    ></path>
                                    </svg>
                                </div>
                                <p className="text-white text-sm font-medium leading-normal">User</p>
                                </div>
                                <div className="flex items-center gap-3 px-3 py-2">
                                <div className="text-white" data-icon="Question" data-size="24px" data-weight="regular">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" fill="currentColor" viewBox="0 0 256 256">
                                    <path
                                        d="M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z"
                                    ></path>
                                    </svg>
                                </div>
                                <p className="text-white text-sm font-medium leading-normal">Help</p>
                                </div>
                            </div>
                            </div>
                        </div>
                        <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
                            <div className="flex flex-wrap justify-between gap-3 p-4"><p className="text-white tracking-light text-[32px] font-bold leading-tight min-w-72">My Lists</p></div>
                            <div className="px-4 py-3 @container">
                            <div className="flex overflow-hidden rounded-lg border border-[#403465] bg-[#151122]">
                                <table className="flex-1">
                                <thead>
                                    <tr className="bg-[#201a32]">
                                    <th className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-120 px-4 py-3 text-left text-white w-60 text-[#a093c8] text-sm font-medium leading-normal"></th>
                                    <th className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-240 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">List Title</th>
                                    <th className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-360 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Subject</th>
                                    <th className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-480 px-4 py-3 text-left text-white w-60 text-[#a093c8] text-sm font-medium leading-normal"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-120 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        CaretDown
                                    </td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-240 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        Brazilian Politics
                                    </td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-360 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">politics</td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-480 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Gear
                                    </td>
                                    </tr>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-120 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        CaretDown
                                    </td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-240 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        Tech Innovations
                                    </td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-360 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        technology
                                    </td>
                                    <td className="table-9fbad57a-f957-4b96-bf7d-800d1cd65d70-column-480 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Gear
                                    </td>
                                    </tr>
                                </tbody>
                                </table>
                            </div>
                            </div>
                            <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Brazilian Politics</h3>
                            <div className="px-4 py-3 @container">
                            <div className="flex overflow-hidden rounded-lg border border-[#403465] bg-[#151122]">
                                <table className="flex-1">
                                <thead>
                                    <tr className="bg-[#201a32]">
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-56 px-4 py-3 text-left text-white w-[120px] text-sm font-medium leading-normal"></th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-176 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Item Title</th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-296 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">
                                        Publication Date
                                    </th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-416 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Likes</th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-536 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Shares</th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-656 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Excerpt</th>
                                    <th className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-776 px-4 py-3 text-left text-white w-60 text-[#a093c8] text-sm font-medium leading-normal"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-56 h-[72px] px-4 py-2 w-[120px] text-center text-sm font-normal leading-normal">
                                        <input
                                        type="checkbox"
                                        className="h-5 w-5 rounded border-[#403465] border-2 bg-transparent text-[#7047ea] checked:bg-[#7047ea] checked:border-[#7047ea] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#403465] focus:outline-none"
                                        />
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-176 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        Political Landscape in Brazil
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-296 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        01/01/2024
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-416 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">123</td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-536 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">45</td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-656 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        An overview of the current political situation in Brazil...
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-776 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Generate Content
                                    </td>
                                    </tr>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-56 h-[72px] px-4 py-2 w-[120px] text-center text-sm font-normal leading-normal">
                                        <input
                                        type="checkbox"
                                        className="h-5 w-5 rounded border-[#403465] border-2 bg-transparent text-[#7047ea] checked:bg-[#7047ea] checked:border-[#7047ea] checked:bg-[image:--checkbox-tick-svg] focus:ring-0 focus:ring-offset-0 focus:border-[#403465] focus:outline-none"
                                        />
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-176 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        Recent Elections Analysis
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-296 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        15/01/2024
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-416 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">234</td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-536 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">67</td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-656 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        Analysis of the recent elections and their implications...
                                    </td>
                                    <td className="table-2e08de1c-962f-4b12-b4dd-1a83e1efc1c0-column-776 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Generate Content
                                    </td>
                                    </tr>
                                </tbody>
                                </table>
                            </div>
                            </div>
                            <h3 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] px-4 pb-2 pt-4">Tech Innovations</h3>
                            <div className="px-4 py-3 @container">
                            <div className="flex overflow-hidden rounded-lg border border-[#403465] bg-[#151122]">
                                <table className="flex-1">
                                <thead>
                                    <tr className="bg-[#201a32]">
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-120 px-4 py-3 text-left text-white text-sm font-medium leading-normal"></th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-240 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Item Title</th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-360 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">
                                        Publication Date
                                    </th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-480 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Likes</th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-600 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Shares</th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-720 px-4 py-3 text-left text-white w-[400px] text-sm font-medium leading-normal">Excerpt</th>
                                    <th className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-840 px-4 py-3 text-left text-white w-60 text-[#a093c8] text-sm font-medium leading-normal"></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-120 h-[72px] px-4 py-2 text-sm font-normal leading-normal">false</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-240 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        AI in Healthcare
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-360 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        01/02/2024
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-480 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">345</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-600 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">89</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-720 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        Exploring the use of artificial intelligence in healthcare...
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-840 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Generate Content
                                    </td>
                                    </tr>
                                    <tr className="border-t border-t-[#403465]">
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-120 h-[72px] px-4 py-2 text-sm font-normal leading-normal">false</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-240 h-[72px] px-4 py-2 w-[400px] text-white text-sm font-normal leading-normal">
                                        Blockchain Technology
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-360 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        15/02/2024
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-480 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">456</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-600 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">101</td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-720 h-[72px] px-4 py-2 w-[400px] text-[#a093c8] text-sm font-normal leading-normal">
                                        A deep dive into blockchain technology and its applications...
                                    </td>
                                    <td className="table-0e55898e-4693-4d1d-823d-7a6a9d6f5669-column-840 h-[72px] px-4 py-2 w-60 text-[#a093c8] text-sm font-bold leading-normal tracking-[0.015em]">
                                        Generate Content
                                    </td>
                                    </tr>
                                </tbody>
                                </table>
                            </div>
                            </div>
                            <div className="flex px-4 py-3 justify-end">
                            <button
                                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#7047ea] text-white text-sm font-bold leading-normal tracking-[0.015em]"
                            >
                                <span className="truncate">Generate content from selected</span>
                            </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
  }