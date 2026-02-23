import { postConfirmExchangePoints } from "@mfc/helpers/api/exchangePoints";
import {ConfirmExchangePointsParam} from "@mfc/helpers/interfaces/exchangePoint";

export const usePostConfirmExchangePoints = ()=>{
  async function request( 
    data: ConfirmExchangePointsParam,
    onSuccess:Function,
    onError: Function,
    ){
      try{
        const res:any = await postConfirmExchangePoints(data);
        onSuccess();
      }catch(error){
        onError();
      }finally{

      }


  }
  return [request]
}