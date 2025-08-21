// Гороскоп IT профессий - Основная логика
class ITHoroscope {
    constructor() {
        this.zodiacSigns = {
            aries: { name: 'Овен', icon: '♈', element: 'Огонь' },
            taurus: { name: 'Телец', icon: '♉', element: 'Земля' },
            gemini: { name: 'Близнецы', icon: '♊', element: 'Воздух' },
            cancer: { name: 'Рак', icon: '♋', element: 'Вода' },
            leo: { name: 'Лев', icon: '♌', element: 'Огонь' },
            virgo: { name: 'Дева', icon: '♍', element: 'Земля' },
            libra: { name: 'Весы', icon: '♎', element: 'Воздух' },
            scorpio: { name: 'Скорпион', icon: '♏', element: 'Вода' },
            sagittarius: { name: 'Стрелец', icon: '♐', element: 'Огонь' },
            capricorn: { name: 'Козерог', icon: '♑', element: 'Земля' },
            aquarius: { name: 'Водолей', icon: '♒', element: 'Воздух' },
            pisces: { name: 'Рыбы', icon: '♓', element: 'Вода' }
        };

        this.itProfessions = {
            aries: {
                title: 'Frontend Разработчик',
                icon: 'fas fa-palette',
                description: 'Ваша энергичность и креативность идеально подходят для создания красивых и интерактивных пользовательских интерфейсов. Вы любите быть в центре внимания и создавать впечатляющие визуальные эффекты.',
                skills: ['React', 'Vue.js', 'CSS3', 'JavaScript', 'UI/UX Design'],
                technologies: [
                    { name: 'React', icon: 'fab fa-react', rating: '95%' },
                    { name: 'Vue.js', icon: 'fab fa-vuejs', rating: '88%' },
                    { name: 'Angular', icon: 'fab fa-angular', rating: '82%' },
                    { name: 'TypeScript', icon: 'fas fa-code', rating: '90%' }
                ]
            },
            taurus: {
                title: 'Backend Разработчик',
                icon: 'fas fa-server',
                description: 'Ваша надежность и терпение делают вас идеальным кандидатом для создания стабильных и масштабируемых серверных решений. Вы цените качество и основательность в работе.',
                skills: ['Node.js', 'Python', 'Java', 'Database Design', 'API Development'],
                technologies: [
                    { name: 'Node.js', icon: 'fab fa-node-js', rating: '92%' },
                    { name: 'Python', icon: 'fab fa-python', rating: '95%' },
                    { name: 'Java', icon: 'fab fa-java', rating: '88%' },
                    { name: 'PostgreSQL', icon: 'fas fa-database', rating: '90%' }
                ]
            },
            gemini: {
                title: 'Full Stack Разработчик',
                icon: 'fas fa-layer-group',
                description: 'Ваша адаптивность и любознательность позволяют вам легко переключаться между различными технологиями и создавать комплексные решения от фронтенда до бэкенда.',
                skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Docker'],
                technologies: [
                    { name: 'JavaScript', icon: 'fab fa-js-square', rating: '95%' },
                    { name: 'React', icon: 'fab fa-react', rating: '90%' },
                    { name: 'Node.js', icon: 'fab fa-node-js', rating: '88%' },
                    { name: 'MongoDB', icon: 'fas fa-leaf', rating: '85%' }
                ]
            },
            cancer: {
                title: 'DevOps Инженер',
                icon: 'fas fa-cloud',
                description: 'Ваша интуиция и забота о безопасности делают вас отличным специалистом по автоматизации процессов разработки и развертывания. Вы создаете надежную инфраструктуру.',
                skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Linux'],
                technologies: [
                    { name: 'Docker', icon: 'fab fa-docker', rating: '95%' },
                    { name: 'Kubernetes', icon: 'fas fa-cube', rating: '88%' },
                    { name: 'AWS', icon: 'fab fa-aws', rating: '90%' },
                    { name: 'Jenkins', icon: 'fas fa-cogs', rating: '85%' }
                ]
            },
            leo: {
                title: 'Team Lead / Project Manager',
                icon: 'fas fa-users',
                description: 'Ваше лидерство и харизма идеально подходят для управления командами разработчиков. Вы вдохновляете других и умеете мотивировать команду на достижение целей.',
                skills: ['Leadership', 'Agile', 'Scrum', 'Communication', 'Strategic Planning'],
                technologies: [
                    { name: 'Jira', icon: 'fas fa-tasks', rating: '95%' },
                    { name: 'Confluence', icon: 'fas fa-book', rating: '90%' },
                    { name: 'Slack', icon: 'fab fa-slack', rating: '88%' },
                    { name: 'GitHub', icon: 'fab fa-github', rating: '92%' }
                ]
            },
            virgo: {
                title: 'QA Инженер / Тестировщик',
                icon: 'fas fa-bug',
                description: 'Ваша внимательность к деталям и аналитический склад ума делают вас идеальным специалистом по обеспечению качества. Вы находите ошибки, которые другие могут пропустить.',
                skills: ['Manual Testing', 'Automation Testing', 'Selenium', 'JIRA', 'Test Planning'],
                technologies: [
                    { name: 'Selenium', icon: 'fas fa-robot', rating: '90%' },
                    { name: 'JIRA', icon: 'fas fa-tasks', rating: '95%' },
                    { name: 'Postman', icon: 'fas fa-paper-plane', rating: '88%' },
                    { name: 'Cypress', icon: 'fas fa-shield-alt', rating: '85%' }
                ]
            },
            libra: {
                title: 'UI/UX Дизайнер',
                icon: 'fas fa-paint-brush',
                description: 'Ваше чувство баланса и эстетики позволяет создавать гармоничные и удобные интерфейсы. Вы понимаете потребности пользователей и создаете интуитивные решения.',
                skills: ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Prototyping'],
                technologies: [
                    { name: 'Figma', icon: 'fas fa-palette', rating: '95%' },
                    { name: 'Adobe XD', icon: 'fas fa-paint-brush', rating: '90%' },
                    { name: 'Sketch', icon: 'fas fa-vector-square', rating: '85%' },
                    { name: 'InVision', icon: 'fas fa-eye', rating: '88%' }
                ]
            },
            scorpio: {
                title: 'Cybersecurity Специалист',
                icon: 'fas fa-shield-alt',
                description: 'Ваша проницательность и способность видеть скрытые угрозы делают вас отличным специалистом по информационной безопасности. Вы защищаете данные и системы.',
                skills: ['Penetration Testing', 'Network Security', 'Cryptography', 'Incident Response', 'Security Auditing'],
                technologies: [
                    { name: 'Wireshark', icon: 'fas fa-network-wired', rating: '90%' },
                    { name: 'Metasploit', icon: 'fas fa-bug', rating: '85%' },
                    { name: 'Nmap', icon: 'fas fa-search', rating: '88%' },
                    { name: 'Kali Linux', icon: 'fab fa-linux', rating: '92%' }
                ]
            },
            sagittarius: {
                title: 'Data Scientist / Аналитик',
                icon: 'fas fa-chart-line',
                description: 'Ваша любознательность и стремление к знаниям идеально подходят для анализа данных и машинного обучения. Вы находите скрытые закономерности в информации.',
                skills: ['Python', 'R', 'Machine Learning', 'Statistics', 'Data Visualization'],
                technologies: [
                    { name: 'Python', icon: 'fab fa-python', rating: '95%' },
                    { name: 'TensorFlow', icon: 'fas fa-brain', rating: '88%' },
                    { name: 'Pandas', icon: 'fas fa-table', rating: '90%' },
                    { name: 'Jupyter', icon: 'fas fa-book-open', rating: '85%' }
                ]
            },
            capricorn: {
                title: 'Системный Архитектор',
                icon: 'fas fa-building',
                description: 'Ваша практичность и долгосрочное планирование позволяют создавать надежные и масштабируемые архитектуры систем. Вы думаете о будущем и создаете прочные основы.',
                skills: ['System Design', 'Microservices', 'Cloud Architecture', 'Performance Optimization', 'Scalability'],
                technologies: [
                    { name: 'AWS', icon: 'fab fa-aws', rating: '95%' },
                    { name: 'Azure', icon: 'fab fa-microsoft', rating: '88%' },
                    { name: 'Kubernetes', icon: 'fas fa-cube', rating: '90%' },
                    { name: 'Docker', icon: 'fab fa-docker', rating: '92%' }
                ]
            },
            aquarius: {
                title: 'Инновационный Разработчик',
                icon: 'fas fa-rocket',
                description: 'Ваша оригинальность и стремление к инновациям позволяют создавать революционные решения. Вы всегда в курсе последних технологических трендов и экспериментируете с новыми подходами.',
                skills: ['Blockchain', 'AI/ML', 'IoT', 'AR/VR', 'Emerging Technologies'],
                technologies: [
                    { name: 'Blockchain', icon: 'fas fa-link', rating: '90%' },
                    { name: 'TensorFlow', icon: 'fas fa-brain', rating: '88%' },
                    { name: 'Unity', icon: 'fas fa-gamepad', rating: '85%' },
                    { name: 'IoT', icon: 'fas fa-microchip', rating: '92%' }
                ]
            },
            pisces: {
                title: 'Creative Developer',
                icon: 'fas fa-magic',
                description: 'Ваша креативность и интуиция позволяют создавать уникальные и вдохновляющие цифровые произведения. Вы сочетаете технические навыки с художественным видением.',
                skills: ['Creative Coding', 'WebGL', 'Three.js', 'Animation', 'Interactive Art'],
                technologies: [
                    { name: 'Three.js', icon: 'fas fa-cube', rating: '90%' },
                    { name: 'WebGL', icon: 'fas fa-eye', rating: '85%' },
                    { name: 'Canvas API', icon: 'fas fa-paint-brush', rating: '88%' },
                    { name: 'GSAP', icon: 'fas fa-magic', rating: '92%' }
                ]
            }
        };

        this.luckyTechnologies = [
            'React Hooks', 'TypeScript', 'GraphQL', 'WebAssembly', 'Progressive Web Apps',
            'Serverless Architecture', 'Edge Computing', 'Quantum Computing', '5G Networks',
            'Artificial Intelligence', 'Machine Learning', 'Blockchain', 'IoT', 'AR/VR',
            'Cybersecurity', 'Cloud Native', 'Microservices', 'DevOps', 'Data Science'
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.createParticles();
        this.setupAnimations();
    }

    setupEventListeners() {
        const generateBtn = document.getElementById('generateBtn');
        const newHoroscopeBtn = document.getElementById('newHoroscopeBtn');
        const birthdayInput = document.getElementById('birthdayInput');

        generateBtn.addEventListener('click', () => this.generateHoroscope());
        newHoroscopeBtn.addEventListener('click', () => this.resetHoroscope());
        
        birthdayInput.addEventListener('change', () => {
            if (birthdayInput.value) {
                generateBtn.style.opacity = '1';
                generateBtn.style.pointerEvents = 'auto';
            }
        });

        // Добавляем эффект частиц при наведении на кнопку
        generateBtn.addEventListener('mouseenter', () => this.createButtonParticles(generateBtn));
    }

    createParticles() {
        const particlesContainer = document.getElementById('particlesContainer');
        
        setInterval(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            particle.style.opacity = Math.random() * 0.5 + 0.3;
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 6000);
        }, 200);
    }

    createButtonParticles(button) {
        const particlesContainer = button.querySelector('.btn-particles');
        
        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'absolute';
                particle.style.width = '4px';
                particle.style.height = '4px';
                particle.style.background = '#fff';
                particle.style.borderRadius = '50%';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.pointerEvents = 'none';
                particle.style.animation = 'particleFloat 2s ease-out forwards';
                
                particlesContainer.appendChild(particle);
                
                setTimeout(() => particle.remove(), 2000);
            }, i * 100);
        }
    }

    setupAnimations() {
        // Анимация появления элементов при загрузке
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        });

        document.querySelectorAll('.selector-container, .result-container').forEach(el => {
            el.classList.add('hidden');
            observer.observe(el);
        });
    }

    getZodiacSign(birthDate) {
        const month = birthDate.getMonth() + 1;
        const day = birthDate.getDate();

        if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
        if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
        if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'gemini';
        if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'cancer';
        if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
        if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
        if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'libra';
        if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'scorpio';
        if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'sagittarius';
        if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
        if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
        return 'pisces';
    }

    async generateHoroscope() {
        const birthdayInput = document.getElementById('birthdayInput');
        const generateBtn = document.getElementById('generateBtn');
        
        if (!birthdayInput.value) {
            this.showNotification('Пожалуйста, выберите дату рождения', 'error');
            return;
        }

        // Показываем загрузку
        generateBtn.innerHTML = '<span class="loading"></span> Генерируем...';
        generateBtn.disabled = true;

        // Имитируем загрузку для эффекта
        await this.delay(2000);

        const birthDate = new Date(birthdayInput.value);
        const zodiacSign = this.getZodiacSign(birthDate);
        const profession = this.itProfessions[zodiacSign];
        const luckyTech = this.luckyTechnologies[Math.floor(Math.random() * this.luckyTechnologies.length)];

        this.displayHoroscope(zodiacSign, profession, luckyTech);
        
        // Восстанавливаем кнопку
        generateBtn.innerHTML = '<span class="btn-text">Генерировать Гороскоп</span><div class="btn-glow"></div><div class="btn-particles"></div>';
        generateBtn.disabled = false;
    }

    displayHoroscope(zodiacSign, profession, luckyTech) {
        const birthdaySelector = document.getElementById('birthdaySelector');
        const horoscopeResult = document.getElementById('horoscopeResult');

        // Скрываем селектор даты
        birthdaySelector.style.display = 'none';

        // Заполняем данные гороскопа
        document.getElementById('signIcon').innerHTML = this.zodiacSigns[zodiacSign].icon;
        document.getElementById('signName').textContent = this.zodiacSigns[zodiacSign].name;
        
        document.getElementById('professionTitle').textContent = profession.title;
        document.getElementById('professionIcon').innerHTML = `<i class="${profession.icon}"></i>`;
        document.getElementById('professionDescription').textContent = profession.description;
        
        // Заполняем навыки
        const skillsList = document.getElementById('skillsList');
        skillsList.innerHTML = '';
        profession.skills.forEach((skill, index) => {
            setTimeout(() => {
                const skillItem = document.createElement('div');
                skillItem.className = 'skill-item';
                skillItem.textContent = skill;
                skillsList.appendChild(skillItem);
            }, index * 200);
        });

        // Заполняем совместимость с технологиями
        const compatibilityGrid = document.getElementById('compatibilityGrid');
        compatibilityGrid.innerHTML = '';
        profession.technologies.forEach((tech, index) => {
            setTimeout(() => {
                const techItem = document.createElement('div');
                techItem.className = 'tech-item';
                techItem.innerHTML = `
                    <i class="${tech.icon}"></i>
                    <div class="tech-name">${tech.name}</div>
                    <div class="tech-rating">${tech.rating}</div>
                `;
                compatibilityGrid.appendChild(techItem);
            }, index * 300);
        });

        // Заполняем счастливую технологию
        document.getElementById('luckyTech').textContent = luckyTech;

        // Показываем результат с анимацией
        horoscopeResult.style.display = 'block';
        horoscopeResult.classList.add('visible');

        // Создаем эффект конфетти
        this.createConfetti();
    }

    createConfetti() {
        const colors = ['#00d4ff', '#ff00ff', '#00ff88', '#ffaa00', '#ff0066'];
        
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-10px';
                confetti.style.borderRadius = '50%';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '1000';
                confetti.style.animation = 'confettiFall 3s ease-in forwards';
                
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 3000);
            }, i * 50);
        }
    }

    resetHoroscope() {
        const birthdaySelector = document.getElementById('birthdaySelector');
        const horoscopeResult = document.getElementById('horoscopeResult');
        const birthdayInput = document.getElementById('birthdayInput');

        // Скрываем результат
        horoscopeResult.style.display = 'none';
        horoscopeResult.classList.remove('visible');

        // Показываем селектор даты
        birthdaySelector.style.display = 'block';

        // Очищаем поле ввода
        birthdayInput.value = '';

        // Сбрасываем состояние кнопки
        const generateBtn = document.getElementById('generateBtn');
        generateBtn.style.opacity = '0.5';
        generateBtn.style.pointerEvents = 'none';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '10px';
        notification.style.color = '#fff';
        notification.style.fontWeight = '600';
        notification.style.zIndex = '10000';
        notification.style.transform = 'translateX(100%)';
        notification.style.transition = 'transform 0.3s ease';
        
        if (type === 'error') {
            notification.style.background = 'linear-gradient(45deg, #ff0066, #ff4444)';
        } else {
            notification.style.background = 'linear-gradient(45deg, #00d4ff, #00ff88)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Добавляем CSS для анимации конфетти
const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes confettiFall {
        0% {
            transform: translateY(-10px) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// Инициализация приложения
document.addEventListener('DOMContentLoaded', () => {
    new ITHoroscope();
});
