
import { twMerge } from "tailwind-merge";
import { Marquee } from "../components/Marquee";
import { posts } from "../constants/posts";

const PostCard = ({ img, title, description }) => {
  return (
    <figure
      className={twMerge(
        "relative w-96 h-[28rem] overflow-hidden rounded-2xl border border-gray-50/[0.1] p-4",
        "border-gray-50/[0.1] bg-gray-900/40 hover:bg-royal transition-all duration-300"
      )}
    >
      <img
        className="w-full h-[22rem] object-cover rounded-xl mb-4 transition-transform duration-300 hover:scale-105"
        src={img}
        alt={title}
      />
      <figcaption className="text-white font-semibold mb-1">
        {title}
      </figcaption>
      <p className="text-gray-400 text-sm">{description}</p>
    </figure>
  );
};

export default function Posts() {
  return (
    <div className="items-start mt-20">
      <h2 className="text-heading mb-8">Our Posts</h2>

      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="space-x-4">
          {posts.map((post, index) => (
            <PostCard key={index} {...post} />
          ))}
        </Marquee>
      </div>
    </div>
  );
}