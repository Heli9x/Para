const AppDimension = document.querySelector('.app').getBoundingClientRect();
const projectFiles = document.querySelector('.projects');

class Feature{
    name = '';
    text = '';
    iconName = '';
    constructor(name, text, icon){
        this.name = name;
        this.text = text;
        this.iconName = icon;
    }
}

const featuresList = [
    new Feature('Blender', 'lorem okxek exo 0wuu uwxbx qjo qxq0x hexbx xwxex', 'blender')
]



class Content{
    title = document.getElementById('title');
    description = document.getElementById('description');
    features = document.getElementById('features');
    name = document.getElementById('name');
    image = document.querySelector('.img');
    code = document.querySelector('.project-num');

    Title(text){
        this.title.innerHTML = text;
        this.code.innerHTML = text;
    }

    Name(text){
        this.name.innerHTML = text;
    }

    CreateImage(url){
        this.image.innerHTML = '';
        url = 'dysis.png';
        let img = document.createElement('img');
        img.src = url;
        this.image.appendChild(img);
    }

    Description(text){
        this.description.innerHTML = text;
    }

    CreateFeature(feature=None){
        this.features.innerHTML = '';
        let feat = document.createElement('div');
        feat.classList += 'feat';
        let icon = document.createElement('div');
        icon.classList += `ri-${feature.iconName}-line`;
        feat.appendChild(icon);
        this.features.appendChild(feat);
    }
}

contentStructure = new Content();



class Project{
    name = '';
    title = '';
    descriptions = {mission:'',features:''}
    image = ''; //url
    num = '';

    constructor(name, title, mission, features, imageUrl, num){
        this.name = name;
        this.title = title;
        this.descriptions.features = features;
        this.descriptions.mission = mission;
        this.image = imageUrl;
        this.num = num
    }
}

const projectList = [
    new Project(
        'Dysis', 
        'T02-VP12', 
        'A mordenised home software and enviromnent completely controlled and autometed through computer systems. Dysis earned its spot in the Transcendance vision projects for its futuristic end result.',
        {
            'blender':
            new Feature(
                    'Home Management', 
                    'This is main architectural component of the project', 
                    'home-gear'
                )
        },
        'dysis.png',
        'two'
    ),
    new Project(
        'NeuraLink OS',
        'T03-NL01',
        'An operating system designed for direct neural interface devices. NeuraLink OS allows seamless communication between the brain and digital systems.',
        {
            'neural-sdk': 
                new Feature(
                    'Neural SDK',
                    'A development kit for building apps that communicate with brainwave-reading hardware.',
                    'brain'
                )
        },
        'neuralink.png',
        'three'
    ),
    new Project(
        'AetherGrid',
        'T05-AG07',
        'A decentralized energy management platform for smart cities. AetherGrid enables peer-to-peer power sharing using blockchain technologies.',
        {
            'gridnet': 
                new Feature(
                    'GridNet',
                    'A network simulator for urban smart grid scenarios and energy exchange algorithms.',
                    'flashlight'
                )
        },
        'aethergrid.png',
        'one'
    ),
    new Project(
        'EchoVault',
        'T04-EV03',
        'A next-generation memory archiving system that stores, visualizes, and replays personal moments using holographic interfaces.',
        {
            'holo-sync': 
                new Feature(
                    'HoloSync',
                    'A holographic engine used to render and replay archived memories in real time.',
                    'database'
                )
        },
        'echovault.png',
        'two'
    ),
     new Project(
        'SkyReach',
        'T06-SR88',
        'An autonomous aerial transport network for personal and cargo drones across mega cities.',
        {
            'skylogic': new Feature(
                'SkyLogic',
                'AI flight control system for urban drone traffic optimization.',
                'drone'
            )
        },
        'skyreach.png',
        'three'
    ),
    new Project(
        'Aquacode',
        'T07-AC04',
        'An AI-powered system for real-time oceanic surveillance and environmental protection.',
        {
            'ocean-eye': new Feature(
                'Ocean Eye',
                'A multi-sensor mapping interface that monitors marine life and climate activity.',
                'ocean'
            )
        },
        'aquacode.png',
        'two'
    ),
    new Project(
        'VitraCell',
        'T08-VC11',
        'A biotech project enabling programmable cellular regeneration using nanotechnology.',
        {
            'bioforge': new Feature(
                'BioForge',
                'Software for designing and simulating regenerative nanocells.',
                'cell'
            )
        },
        'vitracell.png',
        'one'
    ),
    new Project(
        'OrbitalMesh',
        'T09-OM17',
        'A low-orbit satellite constellation designed to create a global mesh for internet and data transfer.',
        {
            'meshmap': new Feature(
                'MeshMap',
                'A satellite mesh topology planner with predictive orbital analytics.',
                'satellite'
            )
        },
        'orbitalmesh.png',
        'three'
    ),
    new Project(
        'CryoLink',
        'T10-CL22',
        'CryoLink focuses on deep sleep stasis systems for interplanetary travel.',
        {
            'temp-reg': new Feature(
                'TempReg',
                'Cryogenic environment controller for long-duration human stasis.',
                'cryo'
            )
        },
        'cryolink.png',
        'three'
    ),
    new Project(
        'ChronoKey',
        'T11-CK02',
        'A temporal encryption system that allows data to be locked or revealed based on time triggers.',
        {
            'timecrypt': new Feature(
                'TimeCrypt',
                'A chrono-locked file management tool.',
                'lock'
            )
        },
        'chronokey.png',
        'two'
    ),
    new Project(
        'NovaPulse',
        'T12-NP18',
        'A space propulsion initiative using focused plasma bursts for ultra-fast travel.',
        {
            'plasmathrust': new Feature(
                'PlasmaThrust',
                'Simulation suite for magnetic plasma acceleration systems.',
                'pulse'
            )
        },
        'novapulse.png',
        'three'
    ),
    new Project(
        'GreenSynth',
        'T13-GS10',
        'An AI system that reverse-engineers soil and climate data to regenerate green ecosystems.',
        {
            'floraengine': new Feature(
                'FloraEngine',
                'Ecological AI for synthesizing plant-compatible environments.',
                'plant'
            )
        },
        'greensynth.png',
        'one'
    ),
    new Project(
        'SentinelNet',
        'T14-SN08',
        'A multi-agent surveillance network powered by ethical AI for public safety.',
        {
            'ethowatch': new Feature(
                'Ethowatch',
                'An ethics-compliant surveillance protocol engine.',
                'eye'
            )
        },
        'sentinelnet.png',
        'three'
    ),
    new Project(
        'Quantus',
        'T15-QT20',
        'An experimental quantum computing cloud designed for public scientific research.',
        {
            'qstream': new Feature(
                'QStream',
                'Quantum stream compiler for real-time testing and debugging.',
                'quantum'
            )
        },
        'quantus.png',
        'two'
    ),
    new Project(
        'HelixVerse',
        'T16-HV09',
        'A simulation of alternate biological universes within VR for gene-editing research.',
        {
            'helixsim': new Feature(
                'HelixSim',
                'DNA sequence visualizer in immersive 3D VR environments.',
                'dna'
            )
        },
        'helixverse.png',
        'one'
    ),
    new Project(
        'ZeroForge',
        'T17-ZF06',
        'A zero-gravity construction system for orbital habitats and platforms.',
        {
            'gravweld': new Feature(
                'GravWeld',
                'Zero-gravity compatible welding simulation and automation toolkit.',
                'space'
            )
        },
        'zeroforge.png',
        'three'
    ),
    new Project(
        'NeuroHive',
        'T18-NH05',
        'A decentralized intelligence network where multiple AIs work in swarm behavior.',
        {
            'swarmcore': new Feature(
                'SwarmCore',
                'Framework for cooperative AI decision making.',
                'hive'
            )
        },
        'neurohive.png',
        'two'
    ),
    new Project(
        'Solara',
        'T19-SR19',
        'A climate regulation satellite with solar reflectors for planetary heat management.',
        {
            'solmirror': new Feature(
                'SolMirror',
                'Predictive software for solar radiation redirection.',
                'sun'
            )
        },
        'solara.png',
        'three'
    ),
    new Project(
        'Voxela',
        'T20-VX15',
        'A real-time multilingual voice synthesis and communication enhancer for global VR spaces.',
        {
            'voxlib': new Feature(
                'VoxLib',
                'Linguistic AI library for accent-aware speech generation.',
                'voice'
            )
        },
        'voxela.png',
        'two'
    ),
    new Project(
        'Archaex',
        'T21-AX23',
        'A mixed-reality archaeology engine that reconstructs lost civilizations from fragmented data.',
        {
            'ruinvr': new Feature(
                'RuinVR',
                'Artifact-based cultural reconstruction in immersive VR.',
                'ruins'
            )
        },
        'archaex.png',
        'one'
    ),
    new Project(
        'OmniSynth',
        'T22-OS01',
        'A universal synthesizer of matter using photonic printers and atomic manipulation.',
        {
            'matterforge': new Feature(
                'MatterForge',
                'Blueprint interface for light-driven matter synthesis.',
                'atom'
            )
        },
        'omnisynth.png',
        'three'
    )
];


class PopOver{
    popOverElement = document.querySelector('.popover');
    popOverElementText = document.querySelector('.popover-text');
    popOverElementTitle = document.querySelector('.popover-title');
    constructor(){
        this.popOverElement.addEventListener('click', ()=>{
            this.hide();
        })

    }

    hide(popover=this.popOverElement){
        popover.style.visibility = 'hidden';
    }

    appear(target, feature){
        console.log(target);
        this.popOverElement.style.visibility = 'visible';
        this.popOverElementTitle.innerHTML = feature.name;
        this.popOverElementText.innerHTML = feature.text 
        this.popOverElement.style.top = `${target[2]-AppDimension.top + 30}px`;
        this.popOverElement.style.left = `${target[1] + 10}px`;
        
    }
}

popOverElement = new PopOver();

var projectNum = 0;

function showProject(project){
    contentStructure.Name(project.name);
    contentStructure.Title(project.title);
    contentStructure.Description(project.descriptions.mission);
    contentStructure.CreateImage(project.image);
    Object.keys(project.descriptions.features).map((feat)=>{
        contentStructure.CreateFeature(project.descriptions.features[`${feat}`]);
    });
}

showProject(projectList[projectNum]);


function showAsFiles(){
    projectList.forEach(project => {
        holder = document.createElement('div');
        codeName = document.createElement('div')
        code = document.createElement('div');
        
        holder.classList += 'project';
        codeName.classList += 'name';
        code.classList += 'code';

        codeName.innerHTML = project.title;
        code.innerHTML = project.name;

        holder.appendChild(codeName);
        holder.appendChild(code);

        projectFiles.appendChild(holder);
    });

}


const next = document.querySelector('.next');
const back = document.querySelector('.back');

next.addEventListener('click', ()=>{
    nextProject();
})

back.addEventListener('click', ()=>{
    prevProject();
})

function nextProject(){
    if(projectNum >= projectList.length - 1){
        projectNum = 0
    }
    else{
        projectNum += 1;
    }
    showProject(projectList[projectNum])
}

function prevProject(){
    if(projectNum <= 0){
        projectNum = projectList.length - 1
    }
    else{
        projectNum -= 1;
    }
    showProject(projectList[projectNum]);
}



const features = document.querySelectorAll('.feat');

features.forEach((feat)=>{
    feat.addEventListener('click', (e)=>{
        popOverElement.appear([feat.getBoundingClientRect().height, e.target.getBoundingClientRect().left, feat.getBoundingClientRect().top], projectList[0].descriptions.features['blender']);
    })
})