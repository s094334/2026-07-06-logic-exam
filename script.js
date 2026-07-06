const baseUrl = "https://raw.githubusercontent.com/hexschool/2021-ui-frontend-job/master/frontend_data.json";

const data = getData();

async function getData() {
  try {
    const response = await axios.get(baseUrl);
    return response.data;
  } catch (error) {
    throw new Error(error.message);
  }
}

// 題目一：各學歷人數
async function a() {
  const data = await getData();
  const educationNum = data.reduce((acc, obj) => {
    if (!acc[obj.education]) {
      acc[obj.education] = 0;
    };
    acc[obj.education] += 1;
    return acc;
  },{});
  console.log(educationNum)
  return educationNum;
}

a();

// 題目二： 各地區工作人士佔比人數
async function b() {
  const data = await getData();
  const amount = data.length;
  const areaNum = data.reduce((acc, { company }) => {
    if (!acc[company.area]) {
      acc[company.area] = 0
    }
    acc[company.area] += (1 / amount) * 100;

    return acc;
  }, []);
  console.log(areaNum);
  return areaNum;
}

b();

// 題目三：26~30 年齡族群的平均薪水滿意度為？
async function c() {
  const data = await getData();
  const filterAge = data.filter(item => item.age === "26~30 歲");
  const salaryAvg = filterAge
    .map(item => Number(item.company.salary_score))
    .reduce((acc, obj) => acc + obj, 0) / filterAge.length;
  console.log(`average: ${salaryAvg}`);
  return { "average": salaryAvg };
};

c();

// 題目四：產業簽到區有寫與沒寫的人數比例為？
async function d() {
  const data = await getData();
  const industryMessage = data.map(item => item.company.industry_message);
  const temp = [0, 0]
  for (i=0; i < industryMessage.length; i++){
    if (industryMessage[i] === '') {
      temp[0] += 1;
    } else {
      temp[1] += 1;
    }
  }
  console.log([`["有寫${temp[1]}人",{ no:"沒寫${temp[0]}人" }]`]);
  return [`["有寫${temp[1]}人",{ no:"沒寫${temp[0]}人" }]`]
}

d();

// 題目五：各產業的實體與遠端人數
async function e() {
  const data = await getData();
  const industryNum = data.reduce((acc, { company }) => {
    if (!acc[company.industry]) {
      acc[company.industry] = {};
    }
    acc[company.industry][company.work] = (acc[company.industry][company.work] || 0) + 1;
    return acc;
  }, {})
  console.log(industryNum);
  return industryNum;
}

e();

// 題目六：各產業的男女性比例，與產業滿意度
async function f() {
  const data = await getData();
  const industryGender = data.reduce((acc, { company, gender }) => {
    if(!acc[company.industry]) {
      acc[company.industry] = {};
    }
    if (gender === '男性') {
      acc[company.industry]["男性比例"] = (acc[company.industry]["男性比例"] || 0 ) + 1;
      acc[company.industry]['男性產業滿意度'] = (acc[company.industry]["男性產業滿意度"] || 0) + Number(company.score || 0);
    } else {
      acc[company.industry]["女性比例"] = (acc[company.industry]["女性比例"] || 0 ) + 1;
      acc[company.industry]['女性產業滿意度'] = (acc[company.industry]["女性產業滿意度"] || 0) + Number(company.score || 0);
    }
    return acc;
  }, {});
  console.log(industryGender);
  return industryGender;
}

f();

// 題目七：各年資的實體與遠端工作，平均薪水滿意度為？
async function g() {
  const data = await getData();
  const salaryScore = data.reduce((acc, { company }) => {
  return acc;
  }, []);
  return salaryScore;
};

g();