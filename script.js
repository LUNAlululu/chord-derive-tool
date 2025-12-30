// **************************
// 模块1：预置和弦映射表（核心数据，12个大调的I/IV/V/V7和弦）
// **************************
const chordMap = {
    "C大调": {
        I: { name: "C", type: "大三和弦", notes: "C - E - G", solfeggio: "1 - 3 - 5" },
        IV: { name: "F", type: "大三和弦", notes: "F - A - C", solfeggio: "4 - 6 - 1" },
        V: { name: "G", type: "大三和弦", notes: "G - B - D", solfeggio: "5 - 7 - 2" },
        V7: { name: "G7", type: "属七和弦", notes: "G - B - D - F", solfeggio: "5 - 7 - 2 - 4" }
    },
    "G大调": {
        I: { name: "G", type: "大三和弦", notes: "G - B - D", solfeggio: "1 - 3 - 5" },
        IV: { name: "C", type: "大三和弦", notes: "C - E - G", solfeggio: "4 - 6 - 1" },
        V: { name: "D", type: "大三和弦", notes: "D - F# - A", solfeggio: "5 - 7 - 2" },
        V7: { name: "D7", type: "属七和弦", notes: "D - F# - A - C", solfeggio: "5 - 7 - 2 - 4" }
    },
    "D大调": {
        I: { name: "D", type: "大三和弦", notes: "D - F# - A", solfeggio: "1 - 3 - 5" },
        IV: { name: "G", type: "大三和弦", notes: "G - B - D", solfeggio: "4 - 6 - 1" },
        V: { name: "A", type: "大三和弦", notes: "A - C# - E", solfeggio: "5 - 7 - 2" },
        V7: { name: "A7", type: "属七和弦", notes: "A - C# - E - G", solfeggio: "5 - 7 - 2 - 4" }
    },
    "A大调": {
        I: { name: "A", type: "大三和弦", notes: "A - C# - E", solfeggio: "1 - 3 - 5" },
        IV: { name: "D", type: "大三和弦", notes: "D - F# - A", solfeggio: "4 - 6 - 1" },
        V: { name: "E", type: "大三和弦", notes: "E - G# - B", solfeggio: "5 - 7 - 2" },
        V7: { name: "E7", type: "属七和弦", notes: "E - G# - B - D", solfeggio: "5 - 7 - 2 - 4" }
    },
    "E大调": {
        I: { name: "E", type: "大三和弦", notes: "E - G# - B", solfeggio: "1 - 3 - 5" },
        IV: { name: "A", type: "大三和弦", notes: "A - C# - E", solfeggio: "4 - 6 - 1" },
        V: { name: "B", type: "大三和弦", notes: "B - D# - F#", solfeggio: "5 - 7 - 2" },
        V7: { name: "B7", type: "属七和弦", notes: "B - D# - F# - A", solfeggio: "5 - 7 - 2 - 4" }
    },
    "B大调": {
        I: { name: "B", type: "大三和弦", notes: "B - D# - F#", solfeggio: "1 - 3 - 5" },
        IV: { name: "E", type: "大三和弦", notes: "E - G# - B", solfeggio: "4 - 6 - 1" },
        V: { name: "F#", type: "大三和弦", notes: "F# - A# - C#", solfeggio: "5 - 7 - 2" },
        V7: { name: "F#7", type: "属七和弦", notes: "F# - A# - C# - E", solfeggio: "5 - 7 - 2 - 4" }
    },
    "F#大调": {
        I: { name: "F#", type: "大三和弦", notes: "F# - A# - C#", solfeggio: "1 - 3 - 5" },
        IV: { name: "B", type: "大三和弦", notes: "B - D# - F#", solfeggio: "4 - 6 - 1" },
        V: { name: "C#", type: "大三和弦", notes: "C# - E# - G#", solfeggio: "5 - 7 - 2" },
        V7: { name: "C#7", type: "属七和弦", notes: "C# - E# - G# - B", solfeggio: "5 - 7 - 2 - 4" }
    },
    "C#大调": {
        I: { name: "C#", type: "大三和弦", notes: "C# - E# - G#", solfeggio: "1 - 3 - 5" },
        IV: { name: "F#", type: "大三和弦", notes: "F# - A# - C#", solfeggio: "4 - 6 - 1" },
        V: { name: "G#", type: "大三和弦", notes: "G# - B# - D#", solfeggio: "5 - 7 - 2" },
        V7: { name: "G#7", type: "属七和弦", notes: "G# - B# - D# - F#", solfeggio: "5 - 7 - 2 - 4" }
    },
    "F大调": {
        I: { name: "F", type: "大三和弦", notes: "F - A - C", solfeggio: "1 - 3 - 5" },
        IV: { name: "Bb", type: "大三和弦", notes: "Bb - D - F", solfeggio: "4 - 6 - 1" },
        V: { name: "C", type: "大三和弦", notes: "C - E - G", solfeggio: "5 - 7 - 2" },
        V7: { name: "C7", type: "属七和弦", notes: "C - E - G - Bb", solfeggio: "5 - 7 - 2 - 4" }
    },
    "Bb大调": {
        I: { name: "Bb", type: "大三和弦", notes: "Bb - D - F", solfeggio: "1 - 3 - 5" },
        IV: { name: "Eb", type: "大三和弦", notes: "Eb - G - Bb", solfeggio: "4 - 6 - 1" },
        V: { name: "F", type: "大三和弦", notes: "F - A - C", solfeggio: "5 - 7 - 2" },
        V7: { name: "F7", type: "属七和弦", notes: "F - A - C - Eb", solfeggio: "5 - 7 - 2 - 4" }
    },
    "Eb大调": {
        I: { name: "Eb", type: "大三和弦", notes: "Eb - G - Bb", solfeggio: "1 - 3 - 5" },
        IV: { name: "Ab", type: "大三和弦", notes: "Ab - C - Eb", solfeggio: "4 - 6 - 1" },
        V: { name: "Bb", type: "大三和弦", notes: "Bb - D - F", solfeggio: "5 - 7 - 2" },
        V7: { name: "Bb7", type: "属七和弦", notes: "Bb - D - F - Ab", solfeggio: "5 - 7 - 2 - 4" }
    },
    "Ab大调": {
        I: { name: "Ab", type: "大三和弦", notes: "Ab - C - Eb", solfeggio: "1 - 3 - 5" },
        IV: { name: "Db", type: "大三和弦", notes: "Db - F - Ab", solfeggio: "4 - 6 - 1" },
        V: { name: "Eb", type: "大三和弦", notes: "Eb - G - Bb", solfeggio: "5 - 7 - 2" },
        V7: { name: "Eb7", type: "属七和弦", notes: "Eb - G - Bb - Db", solfeggio: "5 - 7 - 2 - 4" }
    }
};

// **************************
// 模块2：核心工具函数（生成和弦卡片、清空展示区）
// **************************

/**
 * 生成单个和弦卡片的HTML结构
 * @param {string} level 和弦级别（I/IV/V/V7）
 * @param {object} chord 和弦详情（name/type/notes/solfeggio）
 * @returns {string} 和弦卡片HTML
 */
function createChordCard(level, chord) {
    return `
        <div class="chord-card">
            <div class="chord-name">${chord.name}</div>
            <div class="chord-level">${level} 级</div>
            <div class="chord-type">和弦类型：${chord.type}</div>
            <div class="chord-notes">和弦音名：${chord.notes}</div>
            <div class="chord-solfeggio">和弦唱名：${chord.solfeggio}</div>
        </div>
    `;
}

/**
 * 清空和弦展示区
 */
function clearChordContainer() {
    const container = document.getElementById('chordCardContainer');
    container.innerHTML = ''; // 清空原有内容
}

/**
 * 根据选定调性，渲染所有相关和弦卡片
 * @param {string} selectedTonality 选定的调性（如C大调）
 */
function renderChordCards(selectedTonality) {
    // 1. 清空展示区
    clearChordContainer();
    const container = document.getElementById('chordCardContainer');

    // 2. 获取当前调性的和弦数据
    const currentChords = chordMap[selectedTonality];
    if (!currentChords) {
        container.innerHTML = '<div class="empty-tip">暂无该调性的和弦数据</div>';
        return;
    }

    // 3. 遍历IV/V/V7级和弦（I级是主和弦，也可展示）
    const chordLevels = ['IV', 'V', 'V7']; // 按需要调整展示顺序
    let cardHtml = '';
    // 先添加主和弦（I级）
    cardHtml += createChordCard('I（主和弦）', currentChords.I);
    // 再添加下属、属、属七和弦
    chordLevels.forEach(level => {
        const chord = currentChords[level];
        if (chord) {
            let levelDesc = '';
            switch(level) {
                case 'IV': levelDesc = 'IV（下属和弦）'; break;
                case 'V': levelDesc = 'V（属和弦）'; break;
                case 'V7': levelDesc = 'V7（属七和弦）'; break;
                default: levelDesc = level;
            }
            cardHtml += createChordCard(levelDesc, chord);
        }
    });

    // 4. 插入到展示区
    container.innerHTML = cardHtml;
}

// **************************
// 模块3：交互控制（监听调性选择变化）
// **************************
window.onload = function() {
    // 1. 获取调性选择框元素
    const tonalitySelect = document.getElementById('tonalitySelect');

    // 2. 初始化：默认渲染第一个调性（C大调）的和弦
    const defaultTonality = tonalitySelect.value;
    renderChordCards(defaultTonality);

    // 3. 监听选择框变化事件
    tonalitySelect.addEventListener('change', function() {
        const selectedTonality = this.value;
        renderChordCards(selectedTonality); // 重新渲染和弦
    });
};