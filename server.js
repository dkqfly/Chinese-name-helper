require('dotenv').config();
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const KIMI_API_KEY = process.env.KIMI_API_KEY;
const KIMI_API_ENDPOINT = 'https://api.moonshot.cn/v1/chat/completions';

const surnameData = {
    '李': { pinyin: 'Li', valid: true },
    '王': { pinyin: 'Wang', valid: true },
    '张': { pinyin: 'Zhang', valid: true },
    '刘': { pinyin: 'Liu', valid: true },
    '陈': { pinyin: 'Chen', valid: true },
    '杨': { pinyin: 'Yang', valid: true },
    '黄': { pinyin: 'Huang', valid: true },
    '赵': { pinyin: 'Zhao', valid: true },
    '周': { pinyin: 'Zhou', valid: true },
    '吴': { pinyin: 'Wu', valid: true },
    '徐': { pinyin: 'Xu', valid: true },
    '孙': { pinyin: 'Sun', valid: true },
    '马': { pinyin: 'Ma', valid: true },
    '朱': { pinyin: 'Zhu', valid: true },
    '胡': { pinyin: 'Hu', valid: true },
    '林': { pinyin: 'Lin', valid: true },
    '郭': { pinyin: 'Guo', valid: true },
    '何': { pinyin: 'He', valid: true },
    '高': { pinyin: 'Gao', valid: true },
    '罗': { pinyin: 'Luo', valid: true },
    '郑': { pinyin: 'Zheng', valid: true },
    '梁': { pinyin: 'Liang', valid: true },
    '谢': { pinyin: 'Xie', valid: true },
    '宋': { pinyin: 'Song', valid: true },
    '唐': { pinyin: 'Tang', valid: true },
    '许': { pinyin: 'Xu', valid: true },
    '韩': { pinyin: 'Han', valid: true },
    '冯': { pinyin: 'Feng', valid: true },
    '邓': { pinyin: 'Deng', valid: true },
    '曹': { pinyin: 'Cao', valid: true },
    '彭': { pinyin: 'Peng', valid: true },
    '曾': { pinyin: 'Zeng', valid: true },
    '萧': { pinyin: 'Xiao', valid: true },
    '田': { pinyin: 'Tian', valid: true },
    '董': { pinyin: 'Dong', valid: true },
    '袁': { pinyin: 'Yuan', valid: true },
    '潘': { pinyin: 'Pan', valid: true },
    '于': { pinyin: 'Yu', valid: true },
    '蒋': { pinyin: 'Jiang', valid: true },
    '蔡': { pinyin: 'Cai', valid: true },
    '余': { pinyin: 'Yu', valid: true },
    '杜': { pinyin: 'Du', valid: true },
    '叶': { pinyin: 'Ye', valid: true },
    '程': { pinyin: 'Cheng', valid: true },
    '苏': { pinyin: 'Su', valid: true },
    '魏': { pinyin: 'Wei', valid: true },
    '吕': { pinyin: 'Lyu', valid: true },
    '丁': { pinyin: 'Ding', valid: true },
    '任': { pinyin: 'Ren', valid: true },
    '沈': { pinyin: 'Shen', valid: true },
    '姚': { pinyin: 'Yao', valid: true },
    '卢': { pinyin: 'Lu', valid: true },
    '姜': { pinyin: 'Jiang', valid: true },
    '崔': { pinyin: 'Cui', valid: true },
    '钟': { pinyin: 'Zhong', valid: true },
    '谭': { pinyin: 'Tan', valid: true },
    '陆': { pinyin: 'Lu', valid: true },
    '汪': { pinyin: 'Wang', valid: true },
    '范': { pinyin: 'Fan', valid: true },
    '金': { pinyin: 'Jin', valid: true },
    '石': { pinyin: 'Shi', valid: true },
    '廖': { pinyin: 'Liao', valid: true },
    '贾': { pinyin: 'Jia', valid: true },
    '夏': { pinyin: 'Xia', valid: true },
    '韦': { pinyin: 'Wei', valid: true },
    '付': { pinyin: 'Fu', valid: true },
    '方': { pinyin: 'Fang', valid: true },
    '白': { pinyin: 'Bai', valid: true },
    '邹': { pinyin: 'Zou', valid: true },
    '孟': { pinyin: 'Meng', valid: true },
    '熊': { pinyin: 'Xiong', valid: true },
    '秦': { pinyin: 'Qin', valid: true },
    '邱': { pinyin: 'Qiu', valid: true },
    '江': { pinyin: 'Jiang', valid: true },
    '尹': { pinyin: 'Yin', valid: true },
    '薛': { pinyin: 'Xue', valid: true },
    '闫': { pinyin: 'Yan', valid: true },
    '段': { pinyin: 'Duan', valid: true },
    '雷': { pinyin: 'Lei', valid: true },
    '侯': { pinyin: 'Hou', valid: true },
    '史': { pinyin: 'Shi', valid: true },
    '龙': { pinyin: 'Long', valid: true },
    '贺': { pinyin: 'He', valid: true },
    '顾': { pinyin: 'Gu', valid: true },
    '毛': { pinyin: 'Mao', valid: true },
    '郝': { pinyin: 'Hao', valid: true },
    '龚': { pinyin: 'Gong', valid: true },
    '邵': { pinyin: 'Shao', valid: true },
    '万': { pinyin: 'Wan', valid: true },
    '钱': { pinyin: 'Qian', valid: true },
    '严': { pinyin: 'Yan', valid: true },
    '覃': { pinyin: 'Qin', valid: true },
    '武': { pinyin: 'Wu', valid: true },
    '戚': { pinyin: 'Qi', valid: true },
    '明': { pinyin: 'Ming', valid: true }
};

function getSurnamePinyin(surname) {
    return surnameData[surname]?.pinyin || '';
}

function isValidSurname(surname) {
    return surnameData.hasOwnProperty(surname) && surnameData[surname].valid;
}

app.post('/api/generate-name', async (req, res) => {
    try {
        const { gender, meaning, surname, length, style, favorite, avoid, feedback, currentLang } = req.body;
        
        let selectedSurname = surname;
        
        if (selectedSurname && !isValidSurname(selectedSurname)) {
            return res.json({ error: 'Invalid surname' });
        }
        
        const systemPrompt = `你是世界上最好的中文起名专家，专门为外国人起优美、有意义的中文名字。

你非常聪明，能够完全理解用户的所有需求，包括反馈中的各种要求。

核心要求（必须严格遵守）：
1. 如果用户指定了姓氏，必须使用该姓氏，绝对不能换！
2. 名字的字数必须完全符合用户要求！如果用户要3个字（姓氏+2字），就生成3个字的名字，绝对不要多字或少字！
3. 名字必须是优美的、有美好寓意的中文名字
4. 要根据用户的性别、风格、寓意等所有要求来定制
5. 如果用户有反馈，必须认真对待反馈，做出相应调整
6. 返回严格的JSON格式，不要任何其他文字

返回格式（严格JSON）：
{
  "name": "完整中文名字（带姓氏）",
  "surname": "姓氏",
  "pinyin": "拼音，比如：Deng Wenbo",
  "meaning": "详细的寓意解释",
  "explanation": "说明为什么选这个名字，以及如何满足了用户的需求",
  "rarity_score": 稀有度评分，0-100的数字，0是非常常见，100是非常稀有,
  "rarity_description": "稀有度的简单解释"
}

注意：只返回JSON，不要任何其他文字！名字的字数必须完全符合用户要求！rarity_score必须是0-100的整数！`;

        let userPrompt = `请为我生成一个中文名字。

重要要求：
- 性别: ${gender === 'male' ? '男' : '女'}
${selectedSurname ? `- 指定姓氏: ${selectedSurname}（必须使用这个姓氏！）` : '- 不需要指定姓氏'}
${length ? `- 名字总字数: ${length}字（包括姓氏！比如3个字就是姓氏+2字，4个字就是姓氏+3字）` : ''}
${style ? `- 风格: ${style}` : ''}
${meaning ? `- 寓意: ${meaning}` : ''}
${favorite ? `- 喜欢的字或意象: ${favorite}` : ''}
${avoid ? `- 需要避讳的字: ${avoid}` : ''}
${feedback ? `- 用户反馈: ${feedback}` : ''}

特别重要：
1. 名字的字数必须完全符合要求！如果要求${length || '3'}字，就生成${length || '3'}字的名字！
2. 如果用户反馈中提到了要改变稀有度（比如"稀有度低一些"、"更常见"、"不要太稀有"等），你必须生成一个全新的名字，而不是只改评分！
3. 每次都要生成一个新的名字，不要重复之前的名字！

请返回JSON格式的结果。`;

        const requestBody = {
            model: 'moonshot-v1-8k',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 500
        };

        const response = await fetch(KIMI_API_ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${KIMI_API_KEY}`
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        let aiResponse = data.choices[0].message.content;
        
        aiResponse = aiResponse.trim();
        if (aiResponse.startsWith('```json')) {
            aiResponse = aiResponse.slice(7);
        }
        if (aiResponse.startsWith('```')) {
            aiResponse = aiResponse.slice(3);
        }
        if (aiResponse.endsWith('```')) {
            aiResponse = aiResponse.slice(0, -3);
        }
        aiResponse = aiResponse.trim();
        
        let result;
        try {
            result = JSON.parse(aiResponse);
        } catch (parseError) {
            const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                result = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Failed to parse AI response');
            }
        }
        
        if (!result.surname && selectedSurname) {
            result.surname = selectedSurname;
            if (!result.name.startsWith(selectedSurname)) {
                result.name = selectedSurname + result.name.replace(/^[\u4e00-\u9fa5]/, '');
            }
        }
        
        if (!result.pinyin && result.surname) {
            const surnamePinyin = getSurnamePinyin(result.surname);
            result.pinyin = surnamePinyin + ' ' + (result.name.replace(result.surname, '') || '');
        }
        
        res.json(result);
        
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: error.message });
    }
});

app.use(express.static('.'));

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});