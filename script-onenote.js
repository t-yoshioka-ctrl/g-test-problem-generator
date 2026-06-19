// OneNote API統合機能
// Microsoft Graph APIを使用してOneNoteのデータを取得

let accessToken = localStorage.getItem('oneNoteAccessToken');
let selectedNotebook = null;
let selectedSection = null;
let selectedPage = null;

const GRAPH_API_BASE = 'https://graph.microsoft.com/v1.0';

// ページロード時の初期化
document.addEventListener('DOMContentLoaded', function() {
    if (accessToken) {
        updateAuthStatus(true);
    }
});

// トークン認証
async function authenticateWithToken() {
    const token = document.getElementById('accessToken').value.trim();
    
    if (!token) {
        showAuthError('アクセストークンを入力してください。');
        return;
    }

    const btn = document.getElementById('loginBtn');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span>認証中...';

    try {
        // トークンの有効性を確認
        const response = await fetch(`${GRAPH_API_BASE}/me`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('トークンが無効です。');
        }

        const user = await response.json();
        
        // トークンをローカルストレージに保存
        accessToken = token;
        localStorage.setItem('oneNoteAccessToken', token);
        
        updateAuthStatus(true, user.displayName);
        showAuthSuccess(`認証成功: ${user.displayName}`);
        
        // ノートブック一覧を読み込み
        loadNotebooks();
        
    } catch (error) {
        showAuthError(`認証エラー: ${error.message}`);
        console.error('Auth error:', error);
    } finally {
        btn.disabled = false;
        btn.textContent = originalText;
    }
}

// ログアウト
function logoutMicrosoft() {
    accessToken = null;
    localStorage.removeItem('oneNoteAccessToken');
    selectedNotebook = null;
    selectedSection = null;
    selectedPage = null;
    
    updateAuthStatus(false);
    document.getElementById('notebookSection').style.display = 'none';
    document.getElementById('accessToken').value = '';
    showAuthSuccess('ログアウトしました。');
}

// 認証ステータスを更新
function updateAuthStatus(isAuthenticated, userName = null) {
    const authInfo = document.getElementById('authInfo');
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');

    if (isAuthenticated) {
        authInfo.classList.add('authorized');
        authInfo.innerHTML = `<div class="auth-status success">✓ 認証済み${userName ? ': ' + userName : ''}</div>`;
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'inline-block';
        document.getElementById('notebookSection').style.display = 'block';
    } else {
        authInfo.classList.remove('authorized');
        authInfo.innerHTML = `<div class="auth-status">未認証</div>`;
        loginBtn.style.display = 'inline-block';
        logoutBtn.style.display = 'none';
        document.getElementById('notebookSection').style.display = 'none';
    }
}

// ノートブック一覧を読み込み
async function loadNotebooks() {
    try {
        const response = await fetch(`${GRAPH_API_BASE}/me/onenote/notebooks`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('ノートブック一覧の取得に失敗しました。');
        }

        const data = await response.json();
        displayNotebooks(data.value || []);
        
    } catch (error) {
        showAuthError(`エラー: ${error.message}`);
        console.error('Load notebooks error:', error);
    }
}

// ノートブックを表示
function displayNotebooks(notebooks) {
    const container = document.getElementById('notebooksList');
    container.innerHTML = '';

    if (notebooks.length === 0) {
        container.innerHTML = '<p style="color: #999; padding: 20px;">ノートブックが見つかりません。</p>';
        return;
    }

    notebooks.forEach(notebook => {
        const item = document.createElement('div');
        item.className = 'item';
        if (selectedNotebook && selectedNotebook.id === notebook.id) {
            item.classList.add('selected');
        }
        item.textContent = notebook.displayName;
        item.onclick = () => selectNotebook(notebook);
        container.appendChild(item);
    });
}

// ノートブック選択
async function selectNotebook(notebook) {
    selectedNotebook = notebook;
    selectedSection = null;
    selectedPage = null;
    
    // UI更新
    document.querySelectorAll('#notebooksList .item').forEach(item => {
        item.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // セクション読み込み
    document.getElementById('sectionGroup').style.display = 'block';
    document.getElementById('pageGroup').style.display = 'none';
    document.getElementById('problemConfigGroup').style.display = 'none';
    document.getElementById('difficultyGroup').style.display = 'none';
    document.getElementById('generateGroup').style.display = 'none';
    
    await loadSections(notebook.id);
}

// セクション一覧を読み込み
async function loadSections(notebookId) {
    try {
        const response = await fetch(`${GRAPH_API_BASE}/me/onenote/notebooks/${notebookId}/sections`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('セクション一覧の取得に失敗しました。');
        }

        const data = await response.json();
        displaySections(data.value || []);
        
    } catch (error) {
        showAuthError(`エラー: ${error.message}`);
        console.error('Load sections error:', error);
    }
}

// セクションを表示
function displaySections(sections) {
    const container = document.getElementById('sectionsList');
    container.innerHTML = '';

    if (sections.length === 0) {
        container.innerHTML = '<p style="color: #999; padding: 20px;">セクションが見つかりません。</p>';
        return;
    }

    sections.forEach(section => {
        const item = document.createElement('div');
        item.className = 'item';
        if (selectedSection && selectedSection.id === section.id) {
            item.classList.add('selected');
        }
        item.textContent = section.displayName;
        item.onclick = () => selectSection(section);
        container.appendChild(item);
    });
}

// セクション選択
async function selectSection(section) {
    selectedSection = section;
    selectedPage = null;
    
    // UI更新
    document.querySelectorAll('#sectionsList .item').forEach(item => {
        item.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // ページ読み込み
    document.getElementById('pageGroup').style.display = 'block';
    document.getElementById('problemConfigGroup').style.display = 'none';
    document.getElementById('difficultyGroup').style.display = 'none';
    document.getElementById('generateGroup').style.display = 'none';
    
    await loadPages(section.id);
}

// ページ一覧を読み込み
async function loadPages(sectionId) {
    try {
        const response = await fetch(`${GRAPH_API_BASE}/me/onenote/sections/${sectionId}/pages`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('ページ一覧の取得に失敗しました。');
        }

        const data = await response.json();
        displayPages(data.value || []);
        
    } catch (error) {
        showAuthError(`エラー: ${error.message}`);
        console.error('Load pages error:', error);
    }
}

// ページを表示
function displayPages(pages) {
    const container = document.getElementById('pagesList');
    container.innerHTML = '';

    if (pages.length === 0) {
        container.innerHTML = '<p style="color: #999; padding: 20px;">ページが見つかりません。</p>';
        return;
    }

    pages.forEach(page => {
        const item = document.createElement('div');
        item.className = 'item';
        if (selectedPage && selectedPage.id === page.id) {
            item.classList.add('selected');
        }
        item.textContent = page.title;
        item.onclick = () => selectPage(page);
        container.appendChild(item);
    });
}

// ページ選択
function selectPage(page) {
    selectedPage = page;
    
    // UI更新
    document.querySelectorAll('#pagesList .item').forEach(item => {
        item.classList.remove('selected');
    });
    event.target.classList.add('selected');
    
    // 問題生成設定を表示
    document.getElementById('problemConfigGroup').style.display = 'block';
    document.getElementById('difficultyGroup').style.display = 'block';
    document.getElementById('generateGroup').style.display = 'block';
}

// OneNoteから問題を生成
async function generateFromOneNote() {
    if (!selectedPage) {
        showAuthError('ページを選択してください。');
        return;
    }

    const count = parseInt(document.getElementById('oneProblemCount').value);
    const difficulty = document.getElementById('oneDifficulty').value;

    const btn = document.getElementById('generateOneNoteBtn');
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.innerHTML = '<span class="loading"></span>読み込み中...';

    try {
        // ページコンテンツを取得
        const response = await fetch(`${GRAPH_API_BASE}/me/onenote/pages/${selectedPage.id}/content`, {
            headers: {
                'Authorization': `Bearer ${accessToken}`,
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error('ページコンテンツの取得に失敗しました。');
        }

        const html = await response.text();
        
        // HTMLからテキストを抽出
        const text = extractTextFromHTML(html);
        
        if (!text.trim()) {
            showAuthError('ページコンテンツが見つかりません。');
            btn.disabled = false;
            btn.textContent = originalText;
            return;
        }

        // 問題を生成（既存の generateProblems 関数を使用）
        const newProblems = generateProblems(text, count, difficulty);
        problems = problems.concat(newProblems);

        btn.disabled = false;
        btn.textContent = originalText;

        // 成功メッセージ表示
        const successMsg = document.getElementById('successMessageOneNote');
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 3000);

        // 自動的に結果タブに切り替え
        setTimeout(() => {
            document.querySelectorAll('.tab-btn')[3].click();
        }, 500);

    } catch (error) {
        showAuthError(`エラー: ${error.message}`);
        btn.disabled = false;
        btn.textContent = originalText;
        console.error('Generate from OneNote error:', error);
    }
}

// HTMLからテキストを抽出
function extractTextFromHTML(html) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(html, 'text/html');
    
    // スクリプトとスタイルを削除
    const scripts = doc.querySelectorAll('script, style');
    scripts.forEach(script => script.remove());
    
    // テキストを取得
    let text = doc.body.textContent || '';
    
    // 余分な空白を削除
    text = text.replace(/\s+/g, ' ').trim();
    
    return text;
}

// メッセージ表示関数
function showAuthError(message) {
    const errorMsg = document.getElementById('authErrorMessage');
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
    setTimeout(() => errorMsg.classList.remove('show'), 5000);
}

function showAuthSuccess(message) {
    const successMsg = document.getElementById('authSuccessMessage');
    successMsg.textContent = message;
    successMsg.classList.add('show');
    setTimeout(() => successMsg.classList.remove('show'), 5000);
}
