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
      gap: 5px;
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
      min-height: 200px;
      min-width: 400px;
      margin: auto;
    }


    .button {
      padding: 5px 10px;
      border: none;
      cursor: pointer;

      &#reset-button {
        background-color: #4CAF50;
        color: white;
      }

      &.save {
        background-color: #4CAF50;
        color: white;
      }

      &#logout-button,
      &.close {
        background-color: #f44336;
        color: white;
      }
    }

    dialog#game-over-dialog {
      width: 300px;
    }

    .game-info {
      text-align: center;
      font-size: 16px;
      font-weight: bold;
    }

    .game-score {
      align-self: center;
      text-align: center;
      min-width: 200px;
      max-width: 500px;
      border-radius: 10px;
      margin: 0 auto;
      padding: 5px;

      background-color: rgb(124, 114, 114);

      display: flex;
      justify-content: space-between;

      &>div {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;

        &:first-child {
          flex-direction: row-reverse;
        }
      }



      &>div>span {
        --radius: 10px;
        --score-font-size: 16px;

        &.score {
          font-size: var(--score-font-size);
          font-weight: bold;
        }

        &.player {
          display: inline-block;
          width: calc(var(--radius) * 2);
          height: calc(var(--radius) * 2);
          border-radius: var(--radius);
        }

        &#black-player {
          background-color: black;
        }

        &#white-player {
          background-color: white;
        }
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

    <div class="game-score" id="score-panel">
      <div>
        <span class="player" id="black-player"></span>
        <span class="score" id="score-black">2</span>
      </div>
      <div>
        <span class="player" id="white-player"></span>
        <span class="score" id="score-white">2</span>
      </div>
    </div>
    <div class="game-info" id="game-current-player">
      Au noir de jouer ...
    </div>

    <dialog id="game-over-dialog">
      <h2>Fin de la partie</h2>
      <p id="game-over-end-message"></p>
      <p id="game-over-score"></p>
      <button class="button" id="game-over-reset-button">Recommencer</button>
      <button class="button save" id="game-over-save-button">Save Score</button>
      <button class="button close" id="game-over-close-button">close</button>
    </dialog>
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