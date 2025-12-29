import { useState } from "react";
import { getUser } from "./services/githubApi";
import type { User } from "./types/User";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";
import { FaGithub, FaExclamationTriangle } from "react-icons/fa";

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
    setLoading(true);
    setError(null);

    try {
      const userData = await getUser(username);
      setUser(userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro desconhecido");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
       
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <FaGithub className="text-4xl text-gray-800" />
            <h1 className="text-4xl font-bold text-gray-800">
              GitHub User Finder
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Busque informações de qualquer usuário do GitHub
          </p>
        </header>

       
        <div className="mb-8">
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>

        
        {error && (
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
              <FaExclamationTriangle className="text-red-500 text-xl mt-1" />
              <div>
                <h3 className="font-semibold text-red-800">Erro</h3>
                <p className="text-red-600">{error}</p>
                <p className="text-red-500 text-sm mt-1">
                  Tente outro nome de usuário
                </p>
              </div>
            </div>
          </div>
        )}

       
        {user && (
          <div className="animate-fadeIn">
            <UserCard user={user} />
          </div>
        )}

       
        {!user && !error && !loading && (
          <div className="text-center text-gray-500 mt-12">
            <div className="inline-block p-6 bg-white rounded-xl shadow-sm">
              <FaGithub className="text-6xl mx-auto mb-4 text-gray-300" />
              <p className="text-lg">
                Digite um nome de usuário acima para começar
              </p>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="font-bold text-blue-600">octocat</div>
                  <div className="text-sm">Usuário oficial do GitHub</div>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="font-bold text-green-600">torvalds</div>
                  <div className="text-sm">Criador do Linux</div>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg">
                  <div className="font-bold text-purple-600">gaearon</div>
                  <div className="text-sm">Criador do Redux</div>
                </div>
              </div>
            </div>
          </div>
        )}

      
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Desenvolvido com React, TypeScript, Vite e Tailwind CSS</p>
          <p className="mt-1">
            Dados fornecidos pela{" "}
            <a
              href="https://docs.github.com/pt/rest"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              API pública do GitHub
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
