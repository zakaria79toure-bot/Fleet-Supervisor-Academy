/* Client API partagé par l'application web/PWA. Définir API_BASE après déploiement du Worker. */
export class FSAApi {
  constructor(baseUrl, tokenProvider=()=>localStorage.getItem('fsa_token')) { this.base=baseUrl.replace(/\/$/,''); this.tokenProvider=tokenProvider; }
  async request(path,{method='GET',body,headers={}}={}) {
    const token=this.tokenProvider(); const response=await fetch(`${this.base}/api${path}`,{method,headers:{'content-type':'application/json',...(token?{authorization:`Bearer ${token}`} : {}),...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
    const data=await response.json().catch(()=>({error:'Réponse serveur invalide'})); if(!response.ok) throw new Error(data.error||`Erreur HTTP ${response.status}`); return data;
  }
  login(email,password){return this.request('/auth/login',{method:'POST',body:{email,password}});}
  me(){return this.request('/me');}
  dashboard(){return this.request('/dashboard');}
  list(resource,params={}){const q=new URLSearchParams(params);return this.request(`/${resource}?${q}`);}
  create(resource,data){return this.request(`/${resource}`,{method:'POST',body:data});}
  update(resource,id,data){return this.request(`/${resource}/${id}`,{method:'PATCH',body:data});}
  remove(resource,id){return this.request(`/${resource}/${id}`,{method:'DELETE'});}
  latestPositions(){return this.request('/gps/latest');}
  settings(){return this.request('/settings');}
  updateSettings(data){return this.request('/settings',{method:'PATCH',body:data});}
  sites(){return this.request('/sites');}
  createSite(data){return this.request('/sites',{method:'POST',body:data});}
  updateSite(id,data){return this.request(`/sites/${id}`,{method:'PATCH',body:data});}
  alertRules(){return this.request('/alert-rules');}
  createAlertRule(data){return this.request('/alert-rules',{method:'POST',body:data});}
  permissions(){return this.request('/permissions');}
  updatePermissions(permissions){return this.request('/permissions',{method:'PUT',body:{permissions}});}
}
