import type { User } from "../types/User";
import {
  FaGithub,
  FaMapMarkerAlt,
  FaUsers,
  FaStar,
  FaCodeBranch,
} from "react-icons/fa";

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md mx-auto transform transition-transform hover:scale-[1.02]">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        <img
          src={user.avatar_url}
          alt={user.login}
          className="w-32 h-32 rounded-full border-4 border-blue-100"
        />

        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800">
            {user.name || user.login}
          </h2>
          <p className="text-gray-600 mb-2">@{user.login}</p>

          {user.bio && (
            <p className="text-gray-700 mb-4 italic">"{user.bio}"</p>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <FaCodeBranch className="text-blue-500" />
              <span className="font-semibold">{user.public_repos}</span>
              <span className="text-gray-600">Repos</span>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-2">
              <FaUsers className="text-green-500" />
              <span className="font-semibold">{user.followers}</span>
              <span className="text-gray-600">Seguidores</span>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-2">
              <FaStar className="text-yellow-500" />
              <span className="font-semibold">{user.following}</span>
              <span className="text-gray-600">Seguindo</span>
            </div>
          </div>

          {user.location && (
            <div className="flex items-center justify-center md:justify-start gap-2 text-gray-600 mb-4">
              <FaMapMarkerAlt />
              <span>{user.location}</span>
            </div>
          )}

          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded-lg hover:bg-gray-900 transition-colors"
          >
            <FaGithub />
            Ver no GitHub
          </a>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
