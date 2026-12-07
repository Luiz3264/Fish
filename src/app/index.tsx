import { useEffect, useState } from "react";
import { StyleSheet, Pressable, View, Text } from "react-native";

const ANIMALS = [
  "\u{1F433}",
  "\u{1F40B}",
  "\u{1F42C}",
  "\u{1FACD}",
  "\u{1F9AD}",
  "\u{1F41F}",
  "\u{1F420}",
  "\u{1F421}",
  "\u{1F988}",
  "\u{1F419}",
  "\u{1FABC}",
  "\u{1F980}",
  "\u{1F99E}",
  "\u{1F990}",
  "\u{1F991}",
  "\u{1F9AA}",
];
const DAMAGE = 5;
const HEALTH = 10;
const SYMBOL = "\u{1F3A3}";

const rng = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
const randomAnimal = () => ANIMALS[rng(0, ANIMALS.length - 1)];

type Game = {
  user: number;
  fish: number;
  score: number;
  emoji: string;
  gameOver: boolean;
};

const newGame = (): Game => ({
  user: HEALTH,
  fish: HEALTH,
  score: 0,
  emoji: randomAnimal(),
  gameOver: false,
});

function playTurn(g: Game, attack: boolean): Game {
  let { user, fish } = g;

  if (attack) fish -= rng(1, DAMAGE);
  else user = Math.min(HEALTH, user + rng(1, DAMAGE));

  if (rng(0, 1) === 0) user -= rng(1, DAMAGE);
  else fish = Math.min(HEALTH, fish + rng(1, DAMAGE));

  if (user < 1) {
    return { ...g, user: 0, fish, gameOver: true };
  }

  if (fish < 1) {
    return { ...newGame(), score: g.score + 1 };
  }

  return { ...g, user, fish };
}

export default function HomeScreen() {
  const [game, setGame] = useState<Game>({ ...newGame(), emoji: ANIMALS[0] });
  const { user, fish, score, emoji, gameOver } = game;

  useEffect(() => {
    setGame(playTurn(newGame(), rng(0, 1) === 0));
  }, []);

  return (
    <View style={styles.background}>
      <View style={styles.box}>
        <Pressable
          disabled={gameOver}
          style={({ pressed }) => pressed && styles.press}
          onPress={() => setGame((g) => playTurn(g, false))}
        >
          <Text
            style={styles.emoji}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.3}
          >
            {gameOver ? String(score) : emoji}
          </Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => pressed && styles.press}
          onPress={() => {
            if (gameOver) setGame(newGame());
            else setGame((g) => playTurn(g, true));
          }}
        >
          <Text style={styles.text}>
            {gameOver
              ? "ok"
              : `${String(user).padStart(2, "0")}${SYMBOL}${String(fish).padStart(2, "0")}`}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
    backgroundColor: "#191a1b",
  },
  box: {
    width: 256,
    height: 256,
    borderRadius: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121314",
    borderColor: "#2a2b2c",
    borderWidth: 1,
  },
  emoji: {
    color: "white",
    fontFamily: "monospace",
    fontWeight: "bold",
    textAlign: "center",
    userSelect: "none",
    fontSize: 128,
  },
  text: {
    color: "white",
    fontFamily: "monospace",
    fontWeight: "bold",
    textAlign: "center",
    userSelect: "none",
    fontSize: 32,
  },
  press: { transform: [{ scale: 0.8 }] },
});
