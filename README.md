<div align="center">

# Small Game Hub

### Four familiar games, one playful React interface

[**Play the live demo →**](https://smallgamehub.netlify.app)

</div>

![Small Game Hub home screen](https://user-images.githubusercontent.com/119132789/222811162-6e55b7c1-be9b-4ae4-bc48-f95dfe08d03a.png)

## Games

- Tic-tac-toe with turn and winner calculation.
- Rock paper scissors against a randomized computer choice.
- Hangman with letter selection and win/loss state.
- Connect Four with board updates and winner detection.

## What it demonstrates

- Independent stateful game components behind one navigation layer.
- Reusable React event-handling patterns.
- Client-side routing with React Router.
- Responsive, game-specific CSS and visual identity.
- Pure browser gameplay with no backend dependency.

## Architecture

```text
App
└── GeneralPage
    ├── TicTacToe
    ├── RockPaperScissors
    ├── Hangman
    └── ConnectFour
```

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Validate

```bash
npm test -- --watchAll=false
npm run build
```

![Tic-tac-toe inside Small Game Hub](https://user-images.githubusercontent.com/119132789/222811070-687b042b-ccda-4ee8-9087-db5a860f57a6.png)

## Scope

Small Game Hub is a client-side React project designed around compact implementations of classic games. Scores and sessions are not persisted after a refresh.
