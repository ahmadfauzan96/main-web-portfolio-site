export const addCommaLGC = (array, element) => (element !== array.at(-1) ? ", " : "");
export const addCommaARA = (array, element) => (element !== array.at(-1) ? "، " : "");
export const addCommaJPN = (array, element) => (element !== array.at(-1) ? "、" : "");
export const addCommaZHO = (array, element) => (element !== array.at(-1) ? "，" : "");
export const addCommaJAV = (array, element) =>
  element.endsWith("꧀") ? "꧈" : element === array.at(-1) ? "꧉" : " ";
export const addDandaBOD = (array, element) => (element !== array.at(-1) ? "།" : "");

export const addComma = (lang, array, element) =>
  lang.startsWith("ja")
    ? addCommaJPN(array, element)
    : lang.startsWith("zh") || lang.startsWith("yue") || lang.startsWith("nan")
      ? addCommaZHO(array, element)
      : lang.startsWith("ar") ||
          lang.startsWith("fa") ||
          lang.startsWith("ur") ||
          (lang.startsWith("sd") && (!lang.includes("deva") || !lang.includes("Deva"))) ||
          (lang.startsWith("ku") &&
            (!lang.includes("latn") ||
              !lang.includes("Latn") ||
              !lang.includes("cyrl") ||
              !lang.includes("Cyrl"))) ||
          ((lang.startsWith("ks") || lang.startsWith("skr")) &&
            (!lang.includes("deva") || !lang.includes("Deva"))) ||
          lang.startsWith("ps") ||
          lang.startsWith("ug") ||
          lang.startsWith("bcc") ||
          lang.startsWith("bqi") ||
          lang.startsWith("ckb") ||
          lang.startsWith("glk") ||
          lang.startsWith("mzn") ||
          lang.startsWith("pnb") ||
          lang.startsWith("prs") ||
          lang.includes("arab") ||
          lang.includes("Arab")
        ? addCommaARA(array, element)
        : (lang.startsWith("jv") && !lang.includes("java") && !lang.includes("Java")) ||
            lang.includes("java") ||
            lang.includes("Java")
          ? addCommaJAV(array, element)
          : lang.startsWith("bo") ||
              lang.startsWith("dz") ||
              lang.startsWith("sip") ||
              lang.startsWith("lbi") ||
              lang.startsWith("zau") ||
              lang.startsWith("scp") ||
              lang.startsWith("tsj") ||
              lang.startsWith("kkf") ||
              (lang.startsWith("bft") && (lang.includes("tibt") || lang.includes("Tibt"))) ||
              (lang.startsWith("bft") && !lang.includes("arab") && !lang.includes("Arab")) ||
              (lang.startsWith("jul") && (lang.includes("tibt") || lang.includes("Tibt"))) ||
              (lang.startsWith("jul") && !lang.includes("deva") && !lang.includes("Deva")) ||
              (lang.startsWith("xsr") && (lang.includes("tibt") || lang.includes("Tibt"))) ||
              (lang.startsWith("xsr") && !lang.includes("deva") && !lang.includes("Deva"))
            ? addDandaBOD(array, element)
            : addCommaLGC(array, element);
