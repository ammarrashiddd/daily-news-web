import { useEffect, useState } from "react";
import useApi from "../../services/api/useApi";
import { useNavigate } from "react-router";

interface ApiResponse {
  all: string;
  type: string;
  listType: string[];
}

interface RootResponse {
  data: {
    [key: string]: ApiResponse;
  };
}

export default function Navbar() {
  const baseurl = import.meta.env.VITE_BASE_API_URL;
  const { data, loading, error } = useApi<RootResponse>(baseurl);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <nav
      className={`fixed top-0 left-0 w-full p-4 z-50 transition-colors duration-300 border-b-2 border-gray-200 
        ${scrolled ? "bg-primary-600 text-white shadow-md" : "bg-white text-dark-700"}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center hover:cursor-pointer">
        <div
          className="flex items-center gap-x-2"
          onClick={() => navigate("/")}
        >
          <img
            src={
              scrolled
                ? "/src/assets/logos/Standard Collection 10 White.svg"
                : "/src/assets/logos/Standard Collection 10 Blue.svg"
            }
            alt="logo-brand"
            width={44}
            height={44}
          />
          <h6 className="body-large-semibold">Berita Kini</h6>
        </div>

        <div className="flex gap-5 text-dark-400 body-medium-semibold">
          <button
            className={`transition-all duration-50 hover:cursor-pointer hover:scale-105 ${scrolled ? "text-dark-50 hover:text-white" : "hover:text-primary-800"}`}
            onClick={() => navigate("/")}
          >
            Beranda
          </button>
          {data?.data?.["CNN News"]?.listType.map((type: string) => (
            <button
              key={type}
              className={`capitalize transition-all duration-50 hover:cursor-pointer hover:scale-105 ${scrolled ? "text-dark-50 hover:text-white" : "hover:text-primary-800"}`}
              onClick={() => navigate(`/cnn-news/${type}`)}
            >
              {type.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
