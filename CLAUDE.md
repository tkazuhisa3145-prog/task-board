# CLAUDE.md

このファイルは、Claude Code がこのリポジトリで作業するときのルールです。

## プロジェクト概要

- 名前: task-board
- 内容: タスクの追加・完了切り替え・削除ができるタスクボード

## 技術スタック

- 言語: JavaScript(JSX)。TypeScript は使っていない
- UI: React 19(関数コンポーネントとフック)
- ビルド: Vite 8 + `@vitejs/plugin-react`
- スタイル: 素の CSS。色は `src/index.css` の `:root` で CSS 変数として定義する
- データ保存: ブラウザの localStorage。サーバーやデータベースはない
- 公開: GitHub Actions(Node.js 24)→ GitHub Pages

## コマンド

- `npm install`: 依存パッケージのインストール
- `npm run dev`: 開発サーバーの起動(http://localhost:5173)
- `npm run build`: 本番用ビルド(`dist/` に出力)

テストとリントは未導入。導入したらここに追記する。

## 設計

- 画面と状態管理は `src/App.jsx`、見た目は `src/index.css` にまとまっている。
- タスクは `{ id, title, done }` の配列で、ブラウザの localStorage(キー: `task-board.tasks`)に保存する。形式を変えるときは、保存済みデータの読み込みに注意する。

## コンポーネントの命名規約

現在のコンポーネントは `App` だけ。分割するときも以下に従う。

- コンポーネント: PascalCase の名詞(例: `App`、`TaskItem`)。1ファイルに1つ、`export default function` で定義する。
- ファイル名: コンポーネントは同じ名前の `.jsx`(例: `TaskItem.jsx`)。それ以外は小文字で始める(例: `main.jsx`)。
- 置き場所: `App.jsx` は `src/` 直下、分割したコンポーネントは `src/components/`。
- 関数・変数: camelCase。処理は「動詞 + 対象」で名付ける(例: `addTask`、`toggleTask`、`deleteTask`)。
- state: `[tasks, setTasks]` のように、更新関数は `set` + state名にする。
- props: camelCase。イベントを受け取るものは `on` + 動作にする(例: `onToggle`、`onDelete`)。
- 定数: モジュール直下の固定値は UPPER_SNAKE_CASE(例: `STORAGE_KEY`)。
- CSSクラス: kebab-case(例: `task-list`、`add-form`)。状態は別クラスを足して表す(例: `task done`)。

## デプロイ先

https://tkazuhisa3145-prog.github.io/task-board/

- `main` にプッシュすると、`.github/workflows/deploy.yml` がビルドして自動で公開する。**プッシュした内容はそのまま一般公開される。**
- 事前に GitHub の Settings → Pages で、Source を「GitHub Actions」にしておく必要がある。
- サブパスで配信されるため、`vite.config.js` の `base: './'` を外さない。

## Git運用ルール

**コードを変更するたびに、コミットして GitHub にプッシュする。** 都度の確認は不要。

1. 「変更」の単位は、ひとまとまりの作業(機能追加、バグ修正など)が完了した時点とする。1ファイル編集するごとではない。
2. テストやビルドがある場合は、コミット前に実行して成功を確認する。失敗したままプッシュしない。
3. `git status` と `git diff` で内容を確認し、関係するファイルだけをステージする。
4. コミットメッセージは日本語で、何をなぜ変えたかを簡潔に書く。
5. 現在のブランチにプッシュする(初回は `git push -u origin <ブランチ名>`)。
6. プッシュに失敗したら、原因をユーザーに報告する。成功したように扱わない。

### 禁止事項

- `.env`、APIキー、パスワードなどの秘密情報をコミットしない。
- ユーザーの明示的な指示なしに `git push --force` や `git reset --hard` を実行しない。
- `node_modules` などの依存パッケージやビルド成果物をコミットしない(`.gitignore` に追加する)。
