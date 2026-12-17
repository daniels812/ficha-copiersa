// Datos por modelo (modelos vigentes con clientes en el CRM, sin versiones 01/02/03).
// Solo datos publicados por Ricoh; null = sin dato del fabricante (llenar a mano o con manual de servicio).
// recom: volumen mensual recomendado · intPrev: preventivo cada (clics) · vidaKit: duración del kit (clics)
// intOH: overhaul cada (clics) · vidaEq: vida útil (años) · vidaClics: vida útil (clics totales) · fuente: de dónde sale
(function(){const N=()=>({recom:null,intPrev:null,vidaKit:null,intOH:null,vidaEq:null,vidaClics:null});
const M={};['IM430','IMC300','IMC2500','IMC4500','M320F','SP4510','MP305','MP3054','MP3055','MP4054','MP4055','MP5054','MP5055','MP6054','MP6055',
'MPC2004','MPC2504','MPC3004','MPC3504','MPC4504','MPC6004','MPC305','MPC306','MPC307','MPC406','MPC407','PROC5110S'].forEach(k=>M[k]=N());
// Folleto Ricoh IM C300F: durabilidad máx. 600.000 impresiones o 5 años, lo que ocurra primero.
Object.assign(M.IMC300,{vidaEq:5,vidaClics:600000,fuente:'folleto Ricoh IM C300F (durabilidad)'});
window.MODELOS=M;})();
