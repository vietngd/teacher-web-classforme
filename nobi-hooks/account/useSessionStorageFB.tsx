import {useState, useEffect} from "react";

export const useSessionStorageFB = () => {
  const [keysFb, setKeysFb] = useState<any>(null)
  useEffect(() => {
    if (sessionStorage) {
      let arr = Object.keys(sessionStorage) || [];
      if (arr && arr.length) {
        let findIdx = arr.findIndex(it => it.includes("fbssls"));
        if (findIdx >= 0) {
          setKeysFb(arr[findIdx]);
        }
      }
    }
  }, []);

  function removeStorageFacebook() {
    if (keysFb) {
      sessionStorage.removeItem(keysFb);
    }
  }

  return [
    removeStorageFacebook
  ]
}

