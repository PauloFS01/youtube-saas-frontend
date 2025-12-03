import { NextResponse } from "next/server";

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

export async function GET() {
  const listsOfItems: ListOfItems[] = [
    {
      id: "list1",
      title: "Science & Technology",
      description: "Exploring the latest in tech and scientific discoveries.",
      items: [
        {
          id: "1a",
          title: "The Future of AI",
          description:
            "A look into the next generation of artificial intelligence.",
          date: "Published • 1d ago",
        },
        {
          id: "1b",
          title: "Quantum Computing Explained",
          description: "Breaking down the complexities of quantum mechanics.",
          date: "Published • 3d ago",
        },
        {
          id: "1c",
          title: "Space Exploration Update",
          description: "The latest news from missions beyond our world.",
          date: "Published • 6d ago",
        },
      ],
    },
    {
      id: "list2",
      title: "Arts & Culture",
      description: "A journey through creativity and human expression.",
      items: [
        {
          id: "2a",
          title: "Modern Art Movements",
          description: "From Impressionism to the present day.",
          date: "Published • 2d ago",
        },
        {
          id: "2b",
          title: "The History of Jazz",
          description:
            "Exploring the roots and evolution of a great American art form.",
          date: "Published • 5d ago",
        },
        {
          id: "2c",
          title: "Shakespeare in the Park",
          description: "A review of this year's most captivating performances.",
          date: "Published • 1 week ago",
        },
      ],
    },
    {
      id: "list3",
      title: "Health & Wellness",
      description: "Tips and insights for a healthier, more balanced life.",
      items: [
        {
          id: "3a",
          title: "The Benefits of a Plant-Based Diet",
          description: "How changing what you eat can change your life.",
          date: "Published • 4h ago",
        },
        {
          id: "3b",
          title: "Mindfulness and Meditation",
          description: "Techniques for a calmer, more focused mind.",
          date: "Published • 2d ago",
        },
        {
          id: "3c",
          title: "The Importance of Sleep",
          description: "Why a good night's rest is crucial for your health.",
          date: "Published • 4d ago",
        },
      ],
    },
    {
      id: "list4",
      title: "Business & Finance",
      description: "Stay ahead in the world of commerce and investment.",
      items: [
        {
          id: "4a",
          title: "Stock Market Trends",
          description: "What to watch in the coming months.",
          date: "Published • 12h ago",
        },
        {
          id: "4b",
          title: "The Rise of Small Businesses",
          description: "How entrepreneurs are shaping the economy.",
          date: "Published • 3d ago",
        },
        {
          id: "4c",
          title: "Cryptocurrency Today",
          description:
            "The latest developments in the world of digital currency.",
          date: "Published • 1w ago",
        },
      ],
    },
    {
      id: "list5",
      title: "Travel & Adventure",
      description: "Explore the world's most breathtaking destinations.",
      items: [
        {
          id: "5a",
          title: "Hidden Gems of Southeast Asia",
          description: "Discovering the path less traveled.",
          date: "Published • 6h ago",
        },
        {
          id: "5b",
          title: "A Backpacker's Guide to Europe",
          description: "Traveling through the continent on a budget.",
          date: "Published • 5d ago",
        },
        {
          id: "5c",
          title: "The Great American Road Trip",
          description: "Iconic routes and must-see stops.",
          date: "Published • 2w ago",
        },
      ],
    },
  ];

  return NextResponse.json(listsOfItems);
}
