const relationInput = document.querySelector("#relationInput");
const selfGender = document.querySelector("#selfGender");
const calcButton = document.querySelector("#calcButton");
const answer = document.querySelector("#answer");
const explain = document.querySelector("#explain");
const path = document.querySelector("#path");
const relationSlots = document.querySelector("#relationSlots");
const clearButton = document.querySelector("#clearButton");

const terms = {
  "爸爸": "f",
  "父亲": "f",
  "爸": "f",
  "爹": "f",
  "妈妈": "m",
  "母亲": "m",
  "妈": "m",
  "娘": "m",
  "老公": "h",
  "丈夫": "h",
  "先生": "h",
  "老婆": "w",
  "妻子": "w",
  "太太": "w",
  "哥哥": "ob",
  "兄长": "ob",
  "弟弟": "lb",
  "姐姐": "os",
  "妹妹": "ls",
  "兄弟": "xb",
  "姐妹": "xs",
  "儿子": "s",
  "女儿": "d",
  "孩子": "c",
  "爷爷": "f,f",
  "奶奶": "f,m",
  "外公": "m,f",
  "姥爷": "m,f",
  "外婆": "m,m",
  "姥姥": "m,m",
  "伯伯": "f,ob",
  "伯父": "f,ob",
  "叔叔": "f,lb",
  "姑姑": "f,xs",
  "姑妈": "f,xs",
  "舅舅": "m,xb",
  "姨妈": "m,xs",
  "阿姨": "m,xs"
};

const labelByCode = {
  self: "自己",
  f: "爸爸",
  m: "妈妈",
  h: "老公",
  w: "老婆",
  ob: "哥哥",
  lb: "弟弟",
  os: "姐姐",
  ls: "妹妹",
  xb: "兄弟",
  xs: "姐妹",
  s: "儿子",
  d: "女儿",
  c: "孩子"
};

const relationMap = new Map(Object.entries({
  "self": ["自己", "本人"],
  "f": ["爸爸", "父亲"],
  "m": ["妈妈", "母亲"],
  "h": ["老公", "丈夫"],
  "w": ["老婆", "妻子"],
  "s": ["儿子"],
  "d": ["女儿"],
  "c": ["孩子"],
  "ob": ["哥哥"],
  "lb": ["弟弟"],
  "os": ["姐姐"],
  "ls": ["妹妹"],
  "xb": ["兄弟"],
  "xs": ["姐妹"],
  "f,f": ["爷爷", "祖父"],
  "f,m": ["奶奶", "祖母"],
  "m,f": ["外公", "姥爷"],
  "m,m": ["外婆", "姥姥"],
  "f,ob": ["伯伯", "伯父"],
  "f,lb": ["叔叔"],
  "f,xb": ["叔伯"],
  "f,os": ["姑妈", "姑姑"],
  "f,ls": ["姑妈", "姑姑"],
  "f,xs": ["姑妈", "姑姑"],
  "m,ob": ["舅舅"],
  "m,lb": ["舅舅"],
  "m,xb": ["舅舅"],
  "m,os": ["姨妈", "姨母"],
  "m,ls": ["姨妈", "姨母"],
  "m,xs": ["姨妈", "姨母"],
  "f,f,f": ["曾祖父", "太爷爷"],
  "f,f,m": ["曾祖母", "太奶奶"],
  "f,m,f": ["曾外祖父", "太姥爷"],
  "f,m,m": ["曾外祖母", "太姥姥"],
  "m,f,f": ["外曾祖父"],
  "m,f,m": ["外曾祖母"],
  "m,m,f": ["外曾外祖父"],
  "m,m,m": ["外曾外祖母"],
  "f,f,ob": ["伯祖父"],
  "f,f,lb": ["叔祖父"],
  "f,f,xs": ["姑祖母"],
  "f,m,xb": ["舅祖父"],
  "f,m,xs": ["姨祖母"],
  "m,f,xb": ["外伯祖父", "外叔祖父"],
  "m,f,xs": ["外姑祖母"],
  "m,m,xb": ["外舅祖父"],
  "m,m,xs": ["外姨祖母"],
  "ob,s": ["侄子"],
  "ob,d": ["侄女"],
  "lb,s": ["侄子"],
  "lb,d": ["侄女"],
  "xb,s": ["侄子"],
  "xb,d": ["侄女"],
  "os,s": ["外甥"],
  "os,d": ["外甥女"],
  "ls,s": ["外甥"],
  "ls,d": ["外甥女"],
  "xs,s": ["外甥"],
  "xs,d": ["外甥女"],
  "s,s": ["孙子"],
  "s,d": ["孙女"],
  "d,s": ["外孙"],
  "d,d": ["外孙女"],
  "ob,w": ["嫂子"],
  "lb,w": ["弟妹"],
  "os,h": ["姐夫"],
  "ls,h": ["妹夫"],
  "h,f": ["公公"],
  "h,m": ["婆婆"],
  "w,f": ["岳父"],
  "w,m": ["岳母"],
  "h,ob": ["大伯子"],
  "h,lb": ["小叔子"],
  "h,os": ["大姑子"],
  "h,ls": ["小姑子"],
  "w,ob": ["大舅子"],
  "w,lb": ["小舅子"],
  "w,os": ["大姨子"],
  "w,ls": ["小姨子"],
  "f,ob,w": ["伯母"],
  "f,lb,w": ["婶婶"],
  "f,xs,h": ["姑父"],
  "m,xb,w": ["舅妈"],
  "m,xs,h": ["姨父"],
  "f,ob,s": ["堂兄弟"],
  "f,ob,d": ["堂姐妹"],
  "f,lb,s": ["堂兄弟"],
  "f,lb,d": ["堂姐妹"],
  "f,xb,s": ["堂兄弟"],
  "f,xb,d": ["堂姐妹"],
  "f,xs,s": ["表兄弟"],
  "f,xs,d": ["表姐妹"],
  "m,xb,s": ["表兄弟"],
  "m,xb,d": ["表姐妹"],
  "m,xs,s": ["表兄弟"],
  "m,xs,d": ["表姐妹"]
}));

const selectableTerms = [
  "",
  "爸爸",
  "妈妈",
  "哥哥",
  "弟弟",
  "姐姐",
  "妹妹",
  "老公",
  "老婆",
  "儿子",
  "女儿",
  "爷爷",
  "奶奶",
  "外公",
  "外婆",
  "伯伯",
  "叔叔",
  "姑姑",
  "舅舅",
  "姨妈"
];

const slotLabels = ["第1步", "第2步", "第3步", "第4步", "第5步"];

function parseInput(value) {
  const cleaned = value
    .replace(/\s+/g, "")
    .replace(/我(的)?/g, "")
    .replace(/[，。,.、]/g, "的");

  return cleaned
    .split("的")
    .map((part) => part.trim())
    .filter(Boolean);
}

function expandCodes(parts) {
  const codes = [];
  const unknown = [];

  parts.forEach((part) => {
    const code = terms[part];
    if (!code) {
      unknown.push(part);
      return;
    }
    codes.push(...code.split(","));
  });

  return { codes, unknown };
}

function normalizeCodes(codes, gender) {
  const childCodes = new Set(["s", "d", "c"]);
  const siblingCodes = new Set(["ob", "lb", "os", "ls", "xb", "xs"]);
  const spouseCodes = new Set(["h", "w"]);
  const normalized = [...codes];
  let changed = true;

  while (changed) {
    changed = false;

    for (let index = 0; index < normalized.length - 1; index += 1) {
      const current = normalized[index];
      const next = normalized[index + 1];

      if (current === "self") {
        normalized.splice(index, 1);
        changed = true;
        break;
      }

      if (spouseCodes.has(current) && childCodes.has(next)) {
        normalized.splice(index, 1);
        changed = true;
        break;
      }

      if (
        childCodes.has(current) &&
        (next === "f" || next === "m")
      ) {
        const isSelf = (next === "f" && gender === "male") || (next === "m" && gender === "female");
        const parentCode = isSelf ? "self" : next === "f" ? "h" : "w";
        normalized.splice(index, 2, parentCode);
        changed = true;
        break;
      }

      if (
        index === 0 &&
        spouseCodes.has(current) &&
        normalized.length > 2
      ) {
        normalized.splice(index, 1);
        changed = true;
        break;
      }

      if (current === "f" && next === "w") {
        normalized.splice(index, 2, "m");
        changed = true;
        break;
      }

      if (current === "m" && next === "h") {
        normalized.splice(index, 2, "f");
        changed = true;
        break;
      }

      if (siblingCodes.has(current) && (next === "f" || next === "m")) {
        normalized.splice(index, 2, next);
        changed = true;
        break;
      }
    }
  }

  return normalized;
}

function findRelation(codes) {
  const exact = relationMap.get(codes.join(","));
  if (exact) {
    return exact;
  }

  const generation = findGenerationRelation(codes);
  if (generation) {
    return generation;
  }

  const fuzzyCodes = codes.map((code) => {
    if (code === "ob" || code === "lb") return "xb";
    if (code === "os" || code === "ls") return "xs";
    return code;
  });

  return relationMap.get(fuzzyCodes.join(","));
}

function findGenerationRelation(codes) {
  const ancestors = codes.every((code) => code === "f" || code === "m");
  if (ancestors) {
    const last = codes[codes.length - 1];
    const hasMaternalPath = codes[0] === "m";
    const ancestorMap = {
      3: last === "f" ? ["曾祖父"] : ["曾祖母"],
      4: last === "f" ? ["高祖父"] : ["高祖母"],
      5: last === "f" ? ["天祖父"] : ["天祖母"]
    };
    const result = ancestorMap[codes.length];
    if (result && hasMaternalPath) {
      return result.map((name) => `外${name}`);
    }
    return result;
  }

  const descendants = codes.every((code) => code === "s" || code === "d" || code === "c");
  if (descendants) {
    const last = codes[codes.length - 1];
    const female = last === "d";
    const descendantMap = {
      3: female ? ["曾孙女"] : ["曾孙"],
      4: female ? ["玄孙女"] : ["玄孙"],
      5: female ? ["来孙女"] : ["来孙"]
    };
    return descendantMap[codes.length];
  }

  return null;
}

function renderPath(codes) {
  path.innerHTML = "";
  if (!codes.length) {
    path.innerHTML = "<span>请先输入关系</span>";
    return;
  }

  codes.forEach((code) => {
    const item = document.createElement("span");
    item.textContent = labelByCode[code] || code;
    path.appendChild(item);
  });
}

function calculate() {
  const parts = parseInput(relationInput.value);
  const { codes, unknown } = expandCodes(parts);
  const normalizedCodes = normalizeCodes(codes, selfGender.value);
  const result = findRelation(normalizedCodes);

  renderPath(normalizedCodes);
  answer.classList.toggle("warn", !result);

  if (!parts.length) {
    answer.textContent = "请输入关系";
    explain.textContent = "可以输入“爸爸的妈妈”这类关系链。";
    return;
  }

  if (unknown.length) {
    answer.textContent = "暂未识别";
    explain.textContent = `没有识别到“${unknown.join("、")}”，可以换成爸爸、妈妈、哥哥、姐姐、儿子、女儿等常用说法。`;
    return;
  }

  if (!result) {
    answer.textContent = "暂未收录";
    explain.textContent = "这条关系比较细，当前规则库还没有对应称呼。";
    return;
  }

  answer.textContent = result.join(" / ");
  explain.textContent = `${parts.join("的")}，通常称为：${result.join("、")}。`;
}

function syncInputFromSlots() {
  const selected = Array.from(relationSlots.querySelectorAll("select"))
    .map((select) => select.value)
    .filter(Boolean);
  relationInput.value = selected.join("的");
  calculate();
}

slotLabels.forEach((label) => {
  const wrapper = document.createElement("label");
  wrapper.className = "relation-slot";

  const title = document.createElement("span");
  title.textContent = label;

  const select = document.createElement("select");
  select.setAttribute("aria-label", label);

  selectableTerms.forEach((term) => {
    const option = document.createElement("option");
    option.value = term;
    option.textContent = term || "请选择";
    select.appendChild(option);
  });

  select.addEventListener("change", syncInputFromSlots);
  wrapper.appendChild(title);
  wrapper.appendChild(select);
  relationSlots.appendChild(wrapper);
});

document.querySelectorAll("[data-example]").forEach((button) => {
  button.addEventListener("click", () => {
    relationInput.value = button.dataset.example;
    calculate();
  });
});

calcButton.addEventListener("click", calculate);
selfGender.addEventListener("change", calculate);
relationInput.addEventListener("input", calculate);
relationInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") calculate();
});
clearButton.addEventListener("click", () => {
  relationInput.value = "";
  relationSlots.querySelectorAll("select").forEach((select) => {
    select.value = "";
  });
  calculate();
  relationInput.focus();
});

calculate();
