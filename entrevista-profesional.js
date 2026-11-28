/** Entrevista aportada por el equipo: acceso contextual, reproducción voluntaria y pausa al salir. */
(() => {
  'use strict';
  const V=window.Vitara;
  const section=document.getElementById('entrevista-profesional');
  const video=document.getElementById('professional-interview-video');
  if(!V || !section || !video)return;
  // Priorizar la entrevista en Fuentes, sin mezclarla con el registro estadístico.
  document.querySelector('#view-fuentes .view-head').after(section);
  document.getElementById('open-professional-interview').addEventListener('click',()=>{
    V.abrirVista('fuentes');
    requestAnimationFrame(()=>{
      section.scrollIntoView({block:'start',behavior:'auto'});
      document.getElementById('interview-title').focus({preventScroll:true});
    });
  });
  video.addEventListener('play',()=>document.getElementById('ambient-audio')?.pause());
  video.addEventListener('error',()=>{document.getElementById('interview-playback-status').hidden=false;});
  video.querySelector('source').addEventListener('error',()=>{document.getElementById('interview-playback-status').hidden=false;});
  document.addEventListener('vitara:view',event=>{if(event.detail.id!=='fuentes')video.pause();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
  window.addEventListener('vitara:logout',()=>video.pause());
})();
