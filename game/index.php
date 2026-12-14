<?php
session_start();
if (!isset($_SESSION['user'])) {
  header('Location: /auth');
  exit;
}
?>

<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Other Personal Website</title>
  <style>
    html,
    body {
      margin: 0;
      padding: 0;
      height: 100%;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      font-family: Arial, sans-serif;
    }

    #ui {
      flex: 0 0 auto;
      align-self: center;
      display: flex;
      flex-direction: column;
      gap: 10px;
      justify-content: center;
      align-items: center;
    }

    #game-panel {
      flex: 1;
      min-height: 0;
      min-width: 500px;
      margin: auto;
    }


    .button {
      padding: 10px 20px;
      border: none;
      cursor: pointer;

      &#reset-button {
        background-color: #4CAF50;
        color: white;
      }

      &#logout-button {
        background-color: #f44336;
        color: white;
      }
    }

    .game-info {
      align-self: center;
      text-align: center;

      &>span#score-black {
        color: white;
        background-color: black;
        padding: 0 5px;
      }

      &>span#score-white {
        color: white;
        background-color: #f44336;
        padding: 0 5px;
      }
    }
  </style>
</head>

<body>
  <div id="ui">
    <!-- Button container -->
    <div id="button-container">
      <button class="button" id="reset-button">Reset</button>
      <button class="button" id="logout-button">Logout</button>
    </div>

    <!-- Grid configuration panel -->
    <!-- <div id="gid-config-panel">
      <input type="range" name="num-rows" id="num-rows-range" min="3" max="10" value="5">
      <span id="num-rows-value">5</span>
      <input type="range" name="num-cols" id="num-cols-range" min="3" max="10" value="5">
      <span id="num-cols-value">5</span>
    </div> -->

  </div>

  <!-- Game info panel -->
  <div id="game-info-panel">
    <div class="game-info" id="game-current-player">
      Current Player: <span id="game-current-player-text">black</span>
    </div>
    <div class="game-info" id="score-panel">
      Black:
      <span id="score-black">2</span>
      White:
      <span id="score-white">2</span>
    </div>
  </div>

  <!-- Game canvas -->
  <div id="game-panel"></div>

  <!-- Game scripts -->
  <script type="module" src="../assets/scripts/game.scripts/init-canvas.js"></script>
  <script type="module" src="../assets/scripts/game.scripts/resize.js"></script>
  <script type="module" src="../assets/scripts/game.scripts/init-grid.js"></script>
  <script type="module" src="../assets/scripts/game.scripts/game-engine.js"></script>
  <script type="module" src="../assets/scripts/game.scripts/sync.js"></script>
  <script type="module" src="../assets/scripts/game.scripts/ui.js"></script>
</body>

</html>