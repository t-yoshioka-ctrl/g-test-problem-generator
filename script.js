// グローバル変数
let problems = [];
let selectedTopics = [];
let deleteTargetIndex = -1;

// G検定用の知識ベース
const knowledgeBase = {
    'AI基礎': {
        description: 'AI・人工知能の基本概念',
        keywords: ['人工知能', 'AI', 'Turing test', '知能'],
        problems: [
            { q: 'AIの英語表記はどれか？', opts: ['Artificial Intelligence', 'Advanced Interacting', 'Automatic Insight', 'Artificial Imaging'], ans: 0 },
            { q: 'チューリングテストの提案者は誰か？', opts: ['Alan Turing', 'John McCarthy', 'Marvin Minsky', 'Geoffrey Hinton'], ans: 0 },
            { q: '人工知能の定義で最も一般的なものは？', opts: ['コンピュータが人間と同じ知能を持つこと', 'コンピュータが人間らしく振舞うことができること', 'コンピュータが高速に計算できること', 'コンピュータが学習できること'], ans: 1 },
            { q: 'AIブームは何回あった？', opts: ['1回', '2回', '3回', '4回'], ans: 2 },
            { q: '第一次AIブームの時代は？', opts: ['1950年代～1960年代', '1980年代～1990年代', '2000年代～2010年代', '2020年代'], ans: 0 }
        ]
    },
    '機械学習': {
        description: '機械学習の手法と種類',
        keywords: ['機械学習', '教師あり学習', '教師なし学習', '強化学習'],
        problems: [
            { q: '教師あり学習の例として最も適切なものは？', opts: ['クラスタリング', '画像分類', '異常検知', '次元削減'], ans: 1 },
            { q: '教師なし学習の代表的な手法は？', opts: ['決定木', 'k-means', 'ニューラルネットワーク', '線形回帰'], ans: 1 },
            { q: '強化学習で学習する主体は？', opts: ['教師', 'データセット', 'エージェント', 'アルゴリズム'], ans: 2 },
            { q: '回帰分析は何を予測するか？', opts: ['カテゴリラベル', '連続値', 'クラスタ', 'ランキング'], ans: 1 },
            { q: '分類問題の評価指標として不適切なものは？', opts: ['精度（Accuracy）', '適合率（Precision）', '再現率（Recall）', '相関係数'], ans: 3 }
        ]
    },
    'ディープラーニング': {
        description: 'ニューラルネットワークと深層学習',
        keywords: ['深層学習', 'ニューラルネットワーク', 'CNN', 'RNN', 'LSTM'],
        problems: [
            { q: 'ニューラルネットワークの最小単位は？', opts: ['レイヤー', 'ニューロン', 'フィルター', 'パラメータ'], ans: 1 },
            { q: 'CNNが特に得意とするタスクは？', opts: ['テキスト分類', '画像認識', '音声認識', 'データ圧縮'], ans: 1 },
            { q: 'RNNの特徴として正しいものは？', opts: ['並列処理に最適', '時系列データの処理に適している', '学習が非常に高速', 'パラメータ数が少ない'], ans: 1 },
            { q: 'バックプロパゲーションは何をするアルゴリズムか？', opts: ['データを前方に伝播させる', '勾配を計算して重みを更新する', 'ノードを削除する', 'データを正規化する'], ans: 1 },
            { q: 'ディープラーニングが第三次AIブームを起こした理由は？', opts: ['計算速度の向上', 'データ量の増加とGPUの利用可能性', '新しい言語の開発', '理論的な大発見'], ans: 1 }
        ]
    },
    'CNN・画像認識': {
        description: '畳み込みニューラルネットワークと画像処理',
        keywords: ['CNN', '畳み込み', '画像認識', 'フィルター', 'プーリング'],
        problems: [
            { q: 'CNNにおける畳み込み演算の役割は？', opts: ['出力次元を削減する', '特徴を抽出する', 'ノイズを除去する', 'データを正規化する'], ans: 1 },
            { q: 'プーリング層の目的として正しいものは？', opts: ['特徴の詳細を保持する', 'パラメータ数を減らし計算量を削減する', '画像を拡大する', '色情報を抽出する'], ans: 1 },
            { q: '画像認識で使用される有名なCNNアーキテクチャは？', opts: ['Transformer', 'AlexNet', 'BERT', 'GPT'], ans: 1 },
            { q: '物体検出と画像分類の違いは？', opts: ['計算量だけが異なる', 'バージョンが異なる', '物体検出は位置情報も出力する', '画像分類の方がより複雑'], ans: 2 },
            { q: '転移学習とは？', opts: ['モデルを並列で学習させること', '別タスクで学習したモデルを利用する', 'データを別の形式に変換すること', '複数のモデルを組み合わせること'], ans: 1 }
        ]
    },
    'NLP・自然言語処理': {
        description: '自然言語処理と言語モデル',
        keywords: ['自然言語処理', 'NLP', 'テキスト分類', 'トークン化', 'Word2Vec'],
        problems: [
            { q: '自然言語処理の最初のステップは？', opts: ['学習開始', 'テキストの前処理', 'モデル評価', 'デプロイ'], ans: 1 },
            { q: 'Word2Vecの役割は？', opts: ['単語を数値ベクトルに変換する', 'テキストを圧縮する', '文法を解析する', '感情を判定する'], ans: 0 },
            { q: 'Attentionメカニズムの利点は？', opts: ['学習速度の向上', '重要な部分に注視できるようになること', 'パラメータ数の削減', 'データ量の削減'], ans: 1 },
            { q: 'Transformerアーキテクチャの特徴は？', opts: ['再帰的な処理', '並列処理に最適', 'データ量が少なくても学習できる', '計算速度がRNNより遅い'], ans: 1 },
            { q: 'BERTはどのような学習方法を使用しているか？', opts: ['教師あり学習のみ', '強化学習', '自己教師あり学習（自動エンコーダー的な手法）', '転移学習のみ'], ans: 2 }
        ]
    },
    'データ処理': {
        description: 'データの前処理と特徴量エンジニアリング',
        keywords: ['データ前処理', '正規化', '特徴量', '欠損値'],
        problems: [
            { q: 'データ前処理が重要な理由は？', opts: ['計算を高速化するため', 'データの質を向上させ、モデルの性能を改善するため', 'データベースを保護するため', 'ライセンス費用を削減するため'], ans: 1 },
            { q: '欠損値処理で不適切な方法は？', opts: ['削除', '平均値で埋める', '中央値で埋める', '無視'], ans: 3 },
            { q: '特徴量エンジニアリングの目的は？', opts: ['データ量を増やす', 'モデルの解釈性を低下させる', 'モデルの予測性能を向上させる特徴を作成する', 'コンピュータのメモリを削減する'], ans: 2 },
            { q: '正規化と標準化の違いは？', opts: ['どちらも同じ', '正規化は0-1、標準化は平均0・分散1', '標準化は0-1、正規化は平均0・分散1', 'バージョンが異なる'], ans: 1 },
            { q: 'アウトライアー（外れ値）への対応で最も適切なものは？', opts: ['すべて削除すべき', '検出して適切に処理する', '無視する', 'そのまま使用する'], ans: 1 }
        ]
    },
    'GAN・生成モデル': {
        description: '生成モデルと生成的敵対的ネットワーク',
        keywords: ['GAN', '生成モデル', '敵対的学習', '画像生成'],
        problems: [
            { q: 'GANは何の略か？', opts: ['General Adaptive Network', 'Generative Adversarial Network', 'Global Automated Navigation', 'Graph Attention Network'], ans: 1 },
            { q: 'GANの構成要素は？', opts: ['エンコーダーとデコーダー', 'ジェネレータとディスクリミネータ', 'エンコーダーとジェネレータ', 'エンコーダーとディスクリミネータ'], ans: 1 },
            { q: '生成モデルの用途として最も適切なものは？', opts: ['分類', '異常検知', '新しいデータの生成', '次元削減'], ans: 2 },
            { q: 'VAE（変分自動エンコーダ）の特徴は？', opts: ['データを圧縮するだけ', 'データを生成できない', 'データの圧縮と生成の両方ができる', 'データを分類する'], ans: 2 },
            { q: 'Diffusion Modelはどのような問題に対して効果的か？', opts: ['分類問題', '高品質な画像生成', '回帰問題', 'クラスタリング'], ans: 1 }
        ]
    },
    '強化学習': {
        description: '強化学習と報酬最適化',
        keywords: ['強化学習', '報酬', 'Q学習', 'ポリシー'],
        problems: [
            { q: '強化学習の基本要素は？', opts: ['データセット', 'エージェント、環境、報酬', 'ラベル', 'テストセット'], ans: 1 },
            { q: '報酬とは何か？', opts: ['データのラベル', 'エージェントの行動に対するフィードバック信号', 'モデルの性能指標', 'テストの点数'], ans: 1 },
            { q: 'Q学習で学習する対象は？', opts: ['ジェネレータ', 'Q関数（行動価値関数）', 'ディスクリミネータ', 'エンコーダー'], ans: 1 },
            { q: 'ポリシーとは何か？', opts: ['テストの規則', 'エージェントの行動選択戦略', 'データの使用規則', '報酬の計算方法'], ans: 1 },
            { q: 'Deep Q-Network（DQN）の革新は？', opts: ['正確性', 'スピード', 'ニューラルネットワークでQ値を近似', '新しいデータセット'], ans: 2 }
        ]
    },
    'AI倫理': {
        description: 'AI倫理とAIの社会的責任',
        keywords: ['AI倫理', 'バイアス', 'プライバシー', '説明可能性'],
        problems: [
            { q: 'AIのバイアスの主な原因は？', opts: ['計算速度', 'トレーニングデータの偏り', 'ニューラルネットワークのレイヤー数', 'GPU'], ans: 1 },
            { q: '説明可能性（Explainability）が重要な理由は？', opts: ['速度向上', 'ユーザーがAIの決定を理解できるようにするため', 'データ量削減', 'コスト削減'], ans: 1 },
            { q: 'プライバシーの観点からAIで懸念されるのは？', opts: ['計算速度', 'トレーニングデータから個人情報が漏洩する可能性', 'モデルサイズ', 'ハードウェアコスト'], ans: 1 },
            { q: 'フェアネス（公平性）の定義として正しいものは？', opts: ['すべてのモデルが同じ', 'すべてのグループに対して不公正な扱いをしないこと', 'すべてのデータが同じ', 'すべてのユーザーが同じ'], ans: 1 },
            { q: 'AIの社会的インパクトで懸念される点は？', opts: ['計算量が多い', '雇用への影響、差別、プライバシー侵害など', 'データベースが大きい', 'ラベル付けが難しい'], ans: 1 }
        ]
    },
    'AI産業応用': {
        description: 'AI技術の実ビジネス活用',
        keywords: ['実装', 'ビジネス', '医療', 'リスク'],
        problems: [
            { q: '医療分野でのAI活用の例として最も適切なものは？', opts: ['音楽作成', '画像診断の支援', 'ゲーム開発', 'テキスト翻訳'], ans: 1 },
            { q: '金融分野でのAI活用として一般的なものは？', opts: ['画像生成', '信用スコアリングと不正検知', '音声認識', '自動運転'], ans: 1 },
            { q: 'AIシステムのデプロイ後の監視が重要な理由は？', opts: ['エネルギー消費削減', 'モデルドリフト（時間とともに性能が低下）を検知するため', 'データベースサイズ削減', 'ユーザー数の追跡'], ans: 1 },
            { q: 'AIプロジェクトで最もリスク高い要素は？', opts: ['GPU選択', '不良データとデータの偏り', 'プログラミング言語', 'オペレーティングシステム'], ans: 1 },
            { q: 'AI開発のPOC（概念実証）の目的は？', opts: ['本番環境での運用', '技術的実現可能性の検証', '製品の販売', 'ユーザー教育'], ans: 1 }
        ]
    }
};

// ページロード時の初期化
document.addEventListener('DOMContentLoaded', function() {
    initializeKnowledgeBase();
});

// 知識ベースの初期化
function initializeKnowledgeBase() {
    const knowledgeList = document.getElementById('knowledgeList');
    knowledgeList.innerHTML = '';

    for (const [topic, data] of Object.entries(knowledgeBase)) {
        const item = document.createElement('div');
        item.className = 'knowledge-item';
        item.onclick = () => toggleTopic(topic);
        item.innerHTML = `
            <h3>${topic}</h3>
            <p>${data.description}</p>
        `;
        knowledgeList.appendChild(item);
    }
}

// トピック選択の切り替え
function toggleTopic(topic) {
    const index = selectedTopics.indexOf(topic);
    if (index > -1) {
        selectedTopics.splice(index, 1);
    } else {
        selectedTopics.push(topic);
    }

    // UIの更新
    const items = document.querySelectorAll('.knowledge-item');
    items.forEach((item, idx) => {
        const topicName = Object.keys(knowledgeBase)[idx];
        if (selectedTopics.includes(topicName)) {
            item.classList.add('selected');
        } else {
            item.classList.remove('selected');
        }
    });
}

// タブ切り替え
function switchTab(tabName) {
    // すべてのタブを非表示
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // すべてのボタンを非アクティブ
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // 選択されたタブを表示
    document.getElementById(tabName).classList.add('active');

    // 対応するボタンをアクティブ
    event.target.classList.add('active');

    // 結果タブの場合は統計情報を更新
    if (tabName === 'results') {
        updateStats();
    }
}

// ノートから問題生成
function generateFromNote() {
    const content = document.getElementById('noteContent').value.trim();
    const count = parseInt(document.getElementById('problemCount').value);
    const difficulty = document.getElementById('difficulty').value;

    if (!content) {
        alert('ノートの内容を入力してください。');
        return;
    }

    const btn = document.getElementById('generateBtn');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span>生成中...';

    // 非同期処理をシミュレート
    setTimeout(() => {
        try {
            const newProblems = generateProblems(content, count, difficulty);
            problems = problems.concat(newProblems);
            
            btn.disabled = false;
            btn.textContent = originalText;
            
            // 成功メッセージ表示
            const successMsg = document.getElementById('successMessage');
            successMsg.classList.add('show');
            setTimeout(() => successMsg.classList.remove('show'), 3000);

            // 自動的に結果タブに切り替え
            setTimeout(() => {
                document.querySelectorAll('.tab-btn')[2].click();
            }, 500);
        } catch (error) {
            alert('エラーが発生しました: ' + error.message);
            btn.disabled = false;
            btn.textContent = originalText;
        }
    }, 500);
}

// 知識ベースから問題生成
function generateFromKnowledgeBase() {
    if (selectedTopics.length === 0) {
        alert('トピックを選択してください。');
        return;
    }

    const count = parseInt(document.getElementById('kbProblemCount').value);
    const difficulty = document.getElementById('kbDifficulty').value;

    const btn = document.getElementById('generateKBBtn');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span>生成中...';

    setTimeout(() => {
        try {
            const newProblems = generateFromTopics(selectedTopics, count, difficulty);
            problems = problems.concat(newProblems);

            btn.disabled = false;
            btn.textContent = originalText;

            // 成功メッセージ表示
            const successMsg = document.getElementById('successMessageKB');
            successMsg.classList.add('show');
            setTimeout(() => successMsg.classList.remove('show'), 3000);

            // 自動的に結果タブに切り替え
            setTimeout(() => {
                document.querySelectorAll('.tab-btn')[2].click();
            }, 500);
        } catch (error) {
            alert('エラーが発生しました: ' + error.message);
            btn.disabled = false;
            btn.textContent = originalText;
        }
    }, 500);
}

// トピックベースの問題生成
function generateFromTopics(topics, count, difficulty) {
    const generated = [];
    const allCandidates = [];

    // 選択されたトピックからすべての問題を集める
    for (const topic of topics) {
        if (knowledgeBase[topic]) {
            allCandidates.push(...knowledgeBase[topic].problems);
        }
    }

    // 難易度でフィルタリング
    let filtered = allCandidates;
    if (difficulty !== 'mixed') {
        // 簡易的な難易度分類（実装例）
        // 実際にはより複雑な分類ロジックが必要
    }

    // ランダムに選択
    for (let i = 0; i < Math.min(count, filtered.length); i++) {
        const randomIndex = Math.floor(Math.random() * filtered.length);
        const problem = filtered[randomIndex];
        generated.push({
            question: problem.q,
            options: problem.opts,
            correctAnswer: problem.ans,
            source: 'knowledge-base',
            userAnswer: null
        });
        filtered.splice(randomIndex, 1);
    }

    return generated;
}

// テキストから問題生成（AIのような処理をシミュレート）
function generateProblems(text, count, difficulty) {
    const generated = [];

    // テキストを分析して重要な単語を抽出
    const importantWords = extractKeywords(text);
    
    // 生成テンプレート
    const templates = [
        {
            q: (keyword) => `${keyword}について、最も正しい説明はどれか？`,
            opts: (keyword) => [
                `${keyword}は高速な計算技術である`,
                `${keyword}は学習アルゴリズムの一種である`,
                `${keyword}はデータベース管理ツールである`,
                `${keyword}はソフトウェア開発言語である`
            ]
        },
        {
            q: (keyword) => `${keyword}の主な利点は次のどれか？`,
            opts: (keyword) => [
                `処理速度を大幅に向上できる`,
                `データから自動的に特徴を学習できる`,
                `ハードウェアコストが低い`,
                `学習データが不要`
            ]
        },
        {
            q: (keyword) => `${keyword}を使用する場合、最も注意すべき点は？`,
            opts: (keyword) => [
                `メモリ使用量`,
                `データの質と量、バイアスの存在`,
                `使用するプログラミング言語`,
                `ハードウェアのメーカー`
            ]
        },
        {
            q: (keyword) => `${keyword}の応用分野として最も一般的なものは？`,
            opts: (keyword) => [
                `スポーツ用品の製造`,
                `画像認識や医療診断`,
                `航空機の操縦`,
                `植物の栽培管理`
            ]
        }
    ];

    // 問題を生成
    for (let i = 0; i < Math.min(count, importantWords.length); i++) {
        const keyword = importantWords[i];
        const template = templates[i % templates.length];

        // 正答のインデックスをランダム化
        const correctIndex = Math.floor(Math.random() * 4);
        const options = template.opts(keyword);
        const question = template.q(keyword);

        // オプションをシャッフル
        const shuffledOptions = options.sort(() => Math.random() - 0.5);
        const newCorrectIndex = shuffledOptions.findIndex((opt, idx) => 
            idx === correctIndex || opt.includes('から自動的に') || opt.includes('最も正しい')
        );

        generated.push({
            question: question,
            options: shuffledOptions,
            correctAnswer: newCorrectIndex >= 0 ? newCorrectIndex : 0,
            source: 'custom-note',
            userAnswer: null
        });
    }

    return generated;
}

// テキストからキーワード抽出
function extractKeywords(text) {
    // 基本的なキーワード抽出（実装例）
    const words = text.split(/[\s、。\n]+/).filter(w => w.length > 1);
    
    // G検定関連のキーワード
    const relevantKeywords = [
        'ディープラーニング', '機械学習', 'ニューラルネットワーク',
        '画像認識', 'CNN', 'RNN', 'データ前処理',
        '強化学習', 'GAN', '自然言語処理', 'NLP',
        'AI倫理', 'バイアス', '転移学習'
    ];

    const found = [];
    for (const keyword of relevantKeywords) {
        if (text.includes(keyword) && !found.includes(keyword)) {
            found.push(keyword);
        }
    }

    // 見つからない場合は一般的なキーワードを使用
    if (found.length === 0) {
        const uniqueWords = [...new Set(words)].slice(0, Math.min(5, Math.ceil(parseInt(document.getElementById('problemCount').value))));
        return uniqueWords.length > 0 ? uniqueWords : ['人工知能', '機械学習', 'データ分析'];
    }

    return found.slice(0, Math.min(found.length, parseInt(document.getElementById('problemCount').value)));
}

// 問題表示
function renderProblems() {
    const container = document.getElementById('problemsContainer');

    if (problems.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p>まだ問題がありません。「ノートから生成」または「知識ベース」で問題を作成してください。</p>
            </div>
        `;
        return;
    }

    container.innerHTML = '';

    problems.forEach((problem, index) => {
        const div = document.createElement('div');
        div.className = 'problem';
        div.innerHTML = `
            <div class="problem-number">問題${index + 1}</div>
            <div class="problem-text">${escapeHtml(problem.question)}</div>
            <div class="options" id="options-${index}">
                ${problem.options.map((opt, optIdx) => `
                    <div class="option" onclick="selectAnswer(${index}, ${optIdx})" id="opt-${index}-${optIdx}">
                        ${String.fromCharCode(65 + optIdx)}. ${escapeHtml(opt)}
                    </div>
                `).join('')}
            </div>
            <div class="answer-hint" id="hint-${index}">
                <strong>正解：</strong> ${String.fromCharCode(65 + problem.correctAnswer)}
            </div>
            <div class="problem-actions">
                <button class="btn-secondary copy-btn" onclick="showAnswer(${index})">答えを表示</button>
                <button class="btn-secondary copy-btn" onclick="deleteProblem(${index})">削除</button>
            </div>
        `;
        container.appendChild(div);

        // ユーザーが選択した答えをハイライト
        if (problem.userAnswer !== null) {
            document.getElementById(`opt-${index}-${problem.userAnswer}`).classList.add('selected');
            if (problem.userAnswer === problem.correctAnswer) {
                document.getElementById(`opt-${index}-${problem.userAnswer}`).classList.add('correct');
            } else {
                document.getElementById(`opt-${index}-${problem.userAnswer}`).classList.add('incorrect');
                document.getElementById(`opt-${index}-${problem.correctAnswer}`).classList.add('correct');
            }
            document.getElementById(`hint-${index}`).classList.add('show');
        }
    });
}

// 答え選択
function selectAnswer(problemIndex, optionIndex) {
    problems[problemIndex].userAnswer = optionIndex;
    renderProblems();
    updateStats();
}

// 答えを表示
function showAnswer(index) {
    const hint = document.getElementById(`hint-${index}`);
    hint.classList.toggle('show');
}

// 問題削除
function deleteProblem(index) {
    deleteTargetIndex = index;
    document.getElementById('deleteModal').classList.add('show');
}

// 削除確認
function confirmDelete() {
    problems.splice(deleteTargetIndex, 1);
    renderProblems();
    updateStats();
    closeModal('deleteModal');
}

// モーダルを閉じる
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// すべてリセット
function resetAllProblems() {
    if (confirm('本当にすべての問題をリセットしますか？')) {
        problems = [];
        renderProblems();
        updateStats();
    }
}

// 統計情報を更新
function updateStats() {
    if (problems.length === 0) {
        document.getElementById('statsContainer').style.display = 'none';
        return;
    }

    document.getElementById('statsContainer').style.display = 'block';

    const total = problems.length;
    const answered = problems.filter(p => p.userAnswer !== null).length;
    const correct = problems.filter(p => p.userAnswer === p.correctAnswer).length;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;

    document.getElementById('totalProblems').textContent = total;
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('scorePercentage').textContent = percentage + '%';

    // プログレスバーを更新
    const progress = total > 0 ? (answered / total) * 100 : 0;
    document.getElementById('progressFill').style.width = progress + '%';

    // 問題一覧を再描画
    renderProblems();
}

// 問題をエクスポート
function exportProblems() {
    if (problems.length === 0) {
        alert('エクスポートする問題がありません。');
        return;
    }

    let csv = 'No.,問題,選択肢A,選択肢B,選択肢C,選択肢D,正解,あなたの答え,評価\n';

    problems.forEach((problem, index) => {
        const userAnswer = problem.userAnswer !== null ? String.fromCharCode(65 + problem.userAnswer) : '-';
        const isCorrect = problem.userAnswer === problem.correctAnswer ? '✓' : (problem.userAnswer === null ? '-' : '✗');
        
        const row = [
            index + 1,
            `"${problem.question.replace(/"/g, '""')}"`,
            `"${problem.options[0].replace(/"/g, '""')}"`,
            `"${problem.options[1].replace(/"/g, '""')}"`,
            `"${problem.options[2].replace(/"/g, '""')}"`,
            `"${problem.options[3].replace(/"/g, '""')}"`,
            String.fromCharCode(65 + problem.correctAnswer),
            userAnswer,
            isCorrect
        ];

        csv += row.join(',') + '\n';
    });

    // ダウンロード
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `G検定問題_${new Date().toYYYYMMDD()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// HTMLエスケープ
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 日付フォーマット
Date.prototype.toYYYYMMDD = function() {
    return this.getFullYear() + 
           String(this.getMonth() + 1).padStart(2, '0') + 
           String(this.getDate()).padStart(2, '0');
};

// ノート入力クリア
function clearNoteInput() {
    if (confirm('ノートの内容をクリアしますか？')) {
        document.getElementById('noteContent').value = '';
        document.getElementById('noteContent').focus();
    }
}

// 初期表示
renderProblems();