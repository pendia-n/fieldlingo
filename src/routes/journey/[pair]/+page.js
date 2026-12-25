import {error} from '@sveltejs/kit';
export function load({params}){
 if(!'en_da we_ir he_la ic_on ak_su ca_ba es_na fa_op de_co at_ko'.split(' ').includes(params.pair))error(404,'Unknown journey');
 return {pair:params.pair}
}
