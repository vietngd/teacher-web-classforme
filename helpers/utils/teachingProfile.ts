
export const convertSelectData = (lst: any, fieldValue: string, fieldLabel: string) => {
  let arr: any = [];
  if (lst && lst.length) {
    lst.map((it: any, idx: any) => {
      arr.push({
        ...it,
        value: it[fieldValue],
        label: it[fieldLabel],
      })
    });
  }
  return arr;
};

export const isTypeOfNumber = (val: any) => {
  if (val != null) {
    return typeof val === "number";
  }
  return false;
};

export const renderFileName = (record: any) => {
  if (record.contentType && record.contentType.lastIndexOf("/") != null) {
      return `${record.fileName}.${record.contentType.slice(record.contentType.lastIndexOf("/") + 1, record.contentType.length)}`
  }
  return "";
};

export const convertArrayGroupBy = (list: Array<any>, field: string) => {
  let obj:any = {};
  let arr:any;
  if (list && list.length) {
    
    list.map((it: any, idx: number) => {
      if (it[field]) {
        obj[it[field]] = [...(obj[it[field]] || []), {
          ...it,
          position: idx
        }];
      }
    });
  }

  if (Object.values(obj) && Object.values(obj).length) {
    arr = Object.values(obj) || [];
  }
  return arr;
};
