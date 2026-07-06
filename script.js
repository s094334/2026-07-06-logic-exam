const baseUrl = "https://raw.githubusercontent.com/hexschool/2021-ui-frontend-job/master/frontend_data.json"; // 此次題目要求的 URL

async function getData() {
  try { // 使用 try catch 預防不預期的錯誤
    const response = await axios.get(baseUrl); // 發 get 取得 baseURL 的 json
    return response.data; // 回傳 data
  } catch (error) {
    throw new Error(error.message); // 如果有錯誤，拋出錯誤
  }
}

// 題目一：各學歷人數
async function a() {
  const data = await getData(); // 取得前端從業人員資料
  const educationNum = data.reduce((acc, obj) => { // 使用 reduce 把 data 依學歷累加到 acc 物件裡
    if (!acc[obj.education]) { // 如果物件裡沒有這個學歷，新增這個 key 並給他初始值 0
      acc[obj.education] = 0;
    };
    acc[obj.education] += 1; // 該學歷 +1
    return acc; // 回傳更新的 acc 
  },{}); // 給他一個 {} 初始值
  console.log(educationNum); // 讓 f12 看得到內容
  return educationNum; // 回傳值
}

a(); // 執行 a()

// 題目二： 各地區工作人士佔比人數
async function b() {
  const data = await getData(); // 取得前端從業人員資料
  const amount = data.length; // 取得資料的總數
  const areaNum = data.reduce((acc, { company }) => { // 使用 reduce 把 data 依地區累加到 acc 物件裡
    if (!acc[company.area]) { // 如果物件裡沒有這個地區，新增這個 key 並給他初始值 0
      acc[company.area] = 0
    }
    acc[company.area] += (1 / amount) * 100; // 將資料除以總數成乘百分之百，變成百分比
    return acc; // 回傳更新的 acc 
  }, {}); // 給他一個 {} 初始值

  // 補上這段：把物件轉成題目要的格式
  // 1. Object.entries() 會把物件轉成陣列裡面再包一層陣列，每個內層的陣列是 [key, value]
  // 2. map() 在將 area、percent 組合
  // 3. toFixed(0) 四捨五入成整數
  const result = Object.entries(areaNum).map(([area, percent]) => ({
    [area]: `${percent.toFixed(0)}%`
  }));
  console.log(result) // 讓 f12 看得到內容
  return result; // 回傳值
}

b(); // 執行 b()

// 題目三：26~30 年齡族群的平均薪水滿意度為？
async function c() {
  const data = await getData(); // 取得前端從業人員資料
  const filterAge = data.filter(item => item.age === "26~30 歲"); // 使用 filter 篩選出 26~30 年齡的人
  const salaryAvg = filterAge
    .map(item => Number(item.company.salary_score)) // 取出這些人的薪水滿意度，回傳陣列
    .reduce((acc, obj) => acc + obj, 0) / filterAge.length; // 將薪水滿意度加總後，除以全部 26~30 年齡的總人口
  console.log(`average: ${salaryAvg}`); // 讓 f12 看得到內容
  return { "average": salaryAvg }; // 回傳值
};

c(); // 執行 c()

// 題目四：產業簽到區有寫與沒寫的人數比例為？
async function d() {
  const data = await getData(); // 取得前端從業人員資料
  const industryMessage = data.map(item => item.company.industry_message); // 取出這些人的簽到區內容，回傳陣列
  const temp = [0, 0] // 陣列有兩個數字，第一個數字紀錄空白的人數，第二個數字紀錄有內容的人數
  for (let i=0; i < industryMessage.length; i++){
    industryMessage[i] === '' ? temp[0]++ : temp[1]++; // 判斷如果是空白，在第一個數字加一，反之在第二個數字加一
  }
  const result = [[`有寫${temp[1]}人`, { no: `沒寫${temp[0]}人` }]]; // 組成題目需要的回傳內容
  console.log([`["有寫${temp[1]}人",{ no:"沒寫${temp[0]}人" }]`]); // 讓 f12 看得到內容
  return result; // 回傳值
}

d(); // 執行 d()

// 題目五：各產業的實體與遠端人數
async function e() {
  const data = await getData(); // 取得前端從業人員資料
  const industryNum = data.reduce((acc, { company }) => { // 使用 reduce 把 data 依各產業累加到 acc 物件裡
    if (!acc[company.industry]) { // 如果物件裡沒有這個產業，新增這個 key 並給他一個空物件
      acc[company.industry] = {};
    }
    acc[company.industry][company.work] = (acc[company.industry][company.work] || 0) + 1; // 該產業下方再新增工作型態，並在指定的工作型態 +1
    return acc; // 回傳更新的 acc 
  }, {}) // 給他一個 {} 初始值

  // 補上這段：把物件轉成題目要的格式
  const result = {}; // 先給一個空物件
  for (const [industry, workObj] of Object.entries(industryNum)) { // 先拆產業以及產業底下的工作型態物件 [key, value]
    result[industry] = {}; // 給予每個產業一個空物件
    for (const [work, count] of Object.entries(workObj)) { // 將工作型態物件拆成 [key, value]
      result[industry][work] = `${count}間`; // 在數值加上間
    }
  }
  console.log(result); // 讓 f12 看得到內容
  return result; // 回傳值
}

e(); // 執行 e()

// 題目六：各產業的男女性比例，與產業滿意度
async function f() {
  const data = await getData(); // 取得前端從業人員資料
  const industryGender = data.reduce((acc, { company, gender }) => { // 使用 reduce 把 data 依各產業累加到 acc 物件裡
    if(!acc[company.industry]) { // 如果物件裡沒有這個產業，新增這個 key 並給他一個空物件
      acc[company.industry] = {};
    }
    if (gender === '男性') {
      acc[company.industry]["男性比例"] = (acc[company.industry]["男性比例"] || 0 ) + 1;
      acc[company.industry]['男性產業滿意度'] = (acc[company.industry]["男性產業滿意度"] || 0) + Number(company.score || 0);
    } else if (gender === '女性') {
      acc[company.industry]["女性比例"] = (acc[company.industry]["女性比例"] || 0 ) + 1;
      acc[company.industry]['女性產業滿意度'] = (acc[company.industry]["女性產業滿意度"] || 0) + Number(company.score || 0);
    }
    return acc; // 回傳更新的 acc 
  }, {}); // 給他一個 {} 初始值

  // 補上這段：把物件轉成題目要的格式
  const result = {}; // 先給一個空物件
  for (const [industry, genderObj] of Object.entries(industryGender)) { // 先拆產業以及產業底下的男女比例與產業滿意度 [key, value]
    result[industry] = {}; // 給予每個產業一個空物件
    const countMale = genderObj["男性比例"] || 0; // 計算每一個產業的男生總數
    const countFemale = genderObj["女性比例"] || 0; // 計算每一個產業的女生總數
    const total = countMale + countFemale; // 計算每一個產業的總人數
    
    result[industry] = {
      // 三元運算：如果 total 或 男/女 人數是 0，則給與 0% 或 0分
      男性比例: total ? `${((countMale / total) * 100).toFixed(0)}%` : '0%', // 計算男生比例，並四捨五入成整數
      女性比例: total ? `${((countFemale / total) * 100).toFixed(0)}%` : '0%', // 計算女生比例，並四捨五入成整數
      男性產業滿意度: countMale ? `${(genderObj["男性產業滿意度"] / countMale).toFixed(1)}分` : '0分', // 計算男生產業滿意度，並四捨五入成留小數點一位
      女性產業滿意度: countFemale ? `${(genderObj["女性產業滿意度"] / countFemale).toFixed(1)}分` : '0分', // 計算女生產業滿意度，並四捨五入成留小數點一位
    }
  }
  console.log(result); // 讓 f12 看得到內容
  return result; // 回傳值
}

f(); // 執行 f()

// 題目七：各年資的實體與遠端工作，平均薪水滿意度為？
async function g() {
  const data = await getData(); // 取得前端從業人員資料
  const salaryScore = data.reduce((acc, { company }) => { // 使用 reduce 把 data 依各年資累加到 acc 物件裡
    if (!acc[company.job_tenure]) {
      acc[company.job_tenure] = {}; // 如果物件裡沒有這個年資，新增這個 key 並給他一個空物件
    }
    if (!acc[company.job_tenure][company.work]) {
      acc[company.job_tenure][company.work] = { score: 0, count: 0 }; // 如果年資下方沒有工作型態，新增這個 key 並給他分數 0 跟數量 0，等下計算可以放在這裡
    }
    acc[company.job_tenure][company.work].score += Number(company.salary_score || 0); // 將薪水滿意度分數加上
    acc[company.job_tenure][company.work].count += 1;  // 人數加一
    return acc; // 回傳更新的 acc
  }, {}); // 給他一個 {} 初始值

  const result = []; // 先給一個空陣列之後處理回傳的內容
  for (const [tenure, salaryObj] of Object.entries(salaryScore)) { // 先拆年資以及年資下方的工作型態物件 [key, value]
    const entry = {}; // 讓內層迴圈可以先暫存在這裡

    for (const [work, scoreObj] of Object.entries(salaryObj)) { // 將工作型態物件拆成 [key, value]
      const avg = (scoreObj.score / scoreObj.count).toFixed(1); // 總分除以總人數，算出平均值後四捨五入到小數點後一位
      // 把原始的名稱換成題目規定的 key
      if (work === '實體辦公室') {
        entry['實體辦公室的平均薪水滿意度'] = `${avg}分`;
      } else if (work === '遠端工作') {
        entry['遠端工作的平均薪水滿意度'] = `${avg}分`;
      } else if (work === '混合制') {
        entry['混合制的平均薪水滿意度'] = `${avg}分`;
      }
    }

    result.push({ [`工作經驗${tenure}`]: entry }); // 將資料 push 進 result
  }
  console.log(result); // 讓 f12 看得到內容
  return result; // 回傳值
};

g(); // 執行 g()