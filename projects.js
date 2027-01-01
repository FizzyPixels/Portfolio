// Edit this file to update your portfolio. Empty fields are hidden.
const PROFILE = {
 name: 'Itamar Sarusi', email: '', linkedin: 'https://www.linkedin.com/in/itamar-sarusy-21b972208/', portrait: '',
 about: ["Hi, I'm Itamar. I'm a Technical Artist with 4.5 years of professional experience in mobile game development.", "I worked at Beach Bum on four live-service games, focusing on Unity implementation, animation, asset optimization and production tools.", "I'm currently studying 3D art at Israel Animation College, developing my skills in character animation, modeling, texturing and rigging."],
 resumes: [{title:'Technical Artist',file:'assets/resumes/technical-artist.pdf'},{title:'3D Animator',file:'assets/resumes/3d-animator.pdf'}],
 company: 'https://www.bbumgames.com/',
 games: [{title:'Gin Rummy Stars',icon:'assets/images/Rummy.jpeg',url:'https://play.google.com/store/search?q=Gin%20Rummy%20Stars&c=apps'},{title:'Rummy Rush',icon:'assets/images/Rush.jpeg',url:'https://play.google.com/store/search?q=Rummy%20Rush&c=apps'},{title:'Domino Go',icon:'assets/images/Domino.jpeg',url:'https://play.google.com/store/search?q=Domino%20Go&c=apps'},{title:'OPA!',icon:'assets/images/OPA.jpeg',url:'https://play.google.com/store/apps/details?id=com.bbumgames.opa'}]
};
const PROJECTS = [
 {id:'Lipsync',title:'Lipsync',categories:['animation'],description:'Song: "Eatin Rats" from "Mewgenics". Facial expression and lip synchronization.',software:'Autodesk Maya',media:[{type:'video',src:'assets/videos/Lipsync_Animation.mp4',poster:'assets/previews/Lipsync_Animation.jpg'} ]},
    
 {id:'ball',title:'Ball Animation', software:'Autodesk Maya, Adobe Premiere, Adobe After Effects', categories:['animation'],description:'A simple ball animation practice I decided to take further.',media:[{type:'video',src:'assets/videos/Ball_Animation.mp4',poster:'assets/previews/Ball_Animation.jpg'} ]},
    
 {id:'beach-bum',title:'Beach Bum – 2D Animation & Tech Art',software:'Unity', categories:['animation','technical-art'],description:'Various selected animations & tech art from "Gin Rummy Stars" and "Rummy Rush".',media:[{type:'video',src:'assets/videos/BeachBum_Animation.mp4',poster:'assets/previews/BeachBum_Animation.jpg'} ]},
    
 {id:'3d-reel',title:'3D Art Showreel',categories:['3d-art'],description:'Selected 3D modeling, shading and animation work.',media:[{type:'video',src:'assets/videos/3D_Art_Showreel.mp4',poster:'assets/previews/3D_Art_Showreel.jpg'} ]},
    
 {id:'two-knights',title:'Two Knights',categories:['3d-art'], software:'Autodesk Maya, Substance Painter, Adobe Premiere, Adobe After Effects', description:'3D environment made from scratch.',media:[{type:'video',src:'assets/videos/TwoKnights_3D.mp4',poster:'assets/previews/TwoKnights_3D.jpg'} ]},
    
 {id:'gameshowreel',title:'Game Development Showreel',categories:['game-development'],description:'Selected game development work.',media:[{type:'video',src:'assets/videos/GameDev_Showreel.mp4',poster:'assets/previews/GameDev_Showreel.jpg'} ]},
    
 {id:'isaac',title:'Isaac: Unibirth',categories:['game-development'],role:'Solo developer' ,software:'Unity, Famitracker, NES Screen Tool', description:'A simplified 8-bit-like The Binding of Isaac game in Unity.',itch:'https://fizzypixels.itch.io/isaac-unibirth',media:[{type:'image',src:'assets/images/Isaac.png'}]},
    
 {id:'fragments',title:'Fragments of Madness',categories:['game-development'], role:'UI designer, development, 3D modeling & texturing. Made for "Global Game Jam 2026"', software:'Unity, Maya, Substance Painter', description:'Story-based exploration game.',itch:'https://fizzypixels.itch.io/fragments-of-madness',media:[{type:'image',src:'assets/images/Fragments.png'} ]},
    
 {id:'gweilo',title:'Gweilo',categories:['game-development'],role:'Cinematics, Lighting', software:'Unreal Engine 4', description:'A demo for a top down story-focused brawler.',media:[{type:'image',src:'assets/images/Gweilo.jpg'} ]},
    
 {id:'hotline',title:'Hotline Tiber',categories:['game-development'],role:'Level designer', software:'Unity', description:'A 3D top down shooter',itch:'https://toulpaw.itch.io/hotline-tiber',media:[{type:'image',src:'assets/images/HotlineTiber.png'} ]},
    
 {id:'temperature',title:'Temperature',categories:['game-development'],role:'Animator & Pixel artist', description:'A top down 2D shooter. Watch your temperature meter! Made for "Temperature Game Jam"',itch:'https://toulpaw.itch.io/control-temperature-shooter',software:'Unity, Aseprite', media:[{type:'image',src:'assets/images/Temperature.png'} ]},
    
];
