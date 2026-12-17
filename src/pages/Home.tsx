import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Gamepad2, Users, Hash, User } from "lucide-react";
import { gameList } from "@/games/registry";
import Navbar from "@/components/Navbar";
import { useSocket } from "@/hooks/useSocket";
import { useToast } from "@/hooks/use-toast";
import { v4 as uuidv4 } from 'uuid';

const tips: Record<string, string> = {
  "auto-rush": "Use WASD or arrow keys to drive and Space to brake. On touchscreens, hold the road and drag sideways to steer or down to brake and reverse. Follow yellow to a passenger and green to the destination. Stop between fares to switch vehicles. Complete one fare each in Auto, City and Tourer order to finish the story. Progress saves in this browser when storage is available.",
  "chess": "White moves first. Move a central pawn to open a path for your pieces. Before each move, check whether your opponent can take your queen or put your king in check. Win by trapping their king in checkmate.",
  "city-guesser": "Look for street signs, road markings and the side of the road cars use. Mark your best guess on the map. The closer your pin lands to the scene, the better your score.",
  "trivia": "Read all the choices before you commit. The first correct answer earns a speed bonus, so answer quickly when you know it.",
  "hot-takes": "Pick the option you would actually choose. After the group votes, ask someone on each side to explain their choice before the next prompt.",
  "emoji-decoder": "Say each symbol aloud. A picture can stand for a sound as well as a word. Try combining the sounds into a title or familiar phrase and type your guess.",
};

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { socket, isConnected } = useSocket();
  const { toast } = useToast();
  const [joinName, setJoinName] = useState("");
  const [joinRoomId, setJoinRoomId] = useState("");
  const [isJoining, setIsJoining] = useState(false);

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinName.trim() || !joinRoomId.trim()) return;
    setIsJoining(true);

    if (socket && isConnected) {
      const playerId = uuidv4();
      socket.emit('joinRoom', {
        roomId: joinRoomId,
        playerName: joinName,
        playerId,
        isHost: false,
      });
      // Auto-detect game type via redirect - server will tell us
      // For now navigate to a join route
      navigate(`/join/${joinRoomId}?name=${encodeURIComponent(joinName)}&playerId=${playerId}`);
    } else {
      toast({
        title: "Connection Error",
        description: "Could not connect to the game server.",
        variant: "destructive",
      });
      setIsJoining(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-aurora">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-6xl w-full mx-auto flex flex-col items-center">
          <div className="text-center mb-12 animate-appear">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30 mb-6 float-slow">
              <Gamepad2 className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4">
              <span className="gradient-text">Virtual Spot Scout</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Drive solo in Auto Rush or share a room link with friends. Play right in your browser.
            </p>
          </div>

          {/* Game Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl mb-12 animate-appear" style={{ animationDelay: "0.1s" }}>
            {gameList.map((game) => {
              const Icon = game.icon;
              return (
                <Link
                  key={game.id}
                  className="game-card rounded-lg border shadow-sm focus-visible:ring-4 focus-visible:ring-indigo-500 bg-white/70 backdrop-blur-md border-white/60 cursor-pointer group overflow-hidden"
                  to={`/game/${game.id}/create`}
                >
                  <div className={`h-1.5 ${game.color}`} />
                  <CardHeader className="pb-3">
                    <div className={`w-12 h-12 rounded-xl ${game.color} shadow-md flex items-center justify-center mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{game.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm">
                      {game.description}
                    </CardDescription>
                    <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>
                        {game.minPlayers === game.maxPlayers
                          ? `${game.maxPlayers} players`
                          : `${game.minPlayers}-${game.maxPlayers} players`}
                      </span>
                    </div>
                  </CardContent>
                </Link>
              );
            })}
          </div>

          {/* Join Existing Room */}
          <Card className="w-full max-w-md animate-appear bg-white/70 backdrop-blur-md border-white/60 shadow-lg" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="text-lg">Join an Existing Room</CardTitle>
              <CardDescription>Enter a room code to join a game in progress</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleJoinRoom} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="joinName">Your Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="joinName"
                      placeholder="Enter your name"
                      className="pl-9"
                      value={joinName}
                      onChange={(e) => setJoinName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="joinRoomId">Room Code</Label>
                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="joinRoomId"
                      placeholder="Enter room code"
                      className="pl-9"
                      value={joinRoomId}
                      onChange={(e) => setJoinRoomId(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={isJoining || !joinName.trim() || !joinRoomId.trim()}
                >
                  {isJoining ? "Joining..." : "Join Room"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <section className="mx-auto w-full max-w-3xl px-5 mt-12" aria-labelledby="play-guide">
        <h2 id="play-guide" className="font-bold text-2xl mb-3">How to play</h2>
        <p className="mb-4 text-muted-foreground">Choose a game and enter a nickname. Share the room link with your group. Once everyone is ready, the host can start.</p>
        {gameList.map(game => (
          <details key={game.id} className="border-b py-3">
            <summary className="cursor-pointer font-semibold">{game.name}</summary>
            <p className="mt-2 text-muted-foreground">{tips[game.id]}</p>
          </details>
        ))}
      </section>
      <footer className="mt-16 text-center text-sm text-muted-foreground pb-4">
        <p>Virtual Spot Scout &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Home;
