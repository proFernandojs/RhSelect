document.addEventListener("DOMContentLoaded", () => {
    const questions = [
        {
            question: "Como você se sente ao iniciar uma conversa com novas pessoas?",
            options: ["Muito à vontade", "À vontade", "Neutro", "Desconfortável", "Muito desconfortável"]
        },
        {
            question: "Com que frequência você participa de atividades sociais fora do trabalho?",
            options: ["Sempre", "Frequentemente", "Às vezes", "Raramente", "Nunca"]
        },
        {
            question: "Quando você tem um desentendimento com alguém, como você costuma reagir?",
            options: ["Converso sobre isso imediatamente", "Reflito antes de abordar", 
                      "Evito a situação", "Fico chateado e não falo mais", "Tento ignorar"]
        },
        {
            question: "Como você avalia sua capacidade de ouvir e compreender pontos de vista diferentes dos seus?",
            options: ["Excelente", "Boa", "Regular", "Não muito boa", "Péssima"]
        },
        {
            question: "Em situações em que alguém parece estar triste, como você costuma agir?",
            options: ["Tento ajudar de qualquer forma", "Escuto e ofereço apoio", 
                      "Fico sem saber o que fazer", "Evito envolvimento", "Ignoro a situação"]
        },
        {
            question: "Como você se descreve em situações sociais?",
            options: ["Extrovertido e sociável", "Equilibrado e confortável", 
                      "Neutro", "Tímido e reservado", "Muito ansioso"]
        },
        {
            question: "Você se sente confortável expressando suas opiniões em grupos?",
            options: ["Sempre", "Frequentemente", "Às vezes", "Raramente", "Nunca"]
        },
        {
            question: "Nos últimos meses, com que frequência você se sentiu sobrecarregado socialmente?",
            options: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"]
        },
        {
            question: "Como você lida com situações de estresse no trabalho ou em equipe?",
            options: ["Faço uma pausa e reflito", "Converso com alguém sobre isso", 
                      "Ignoro e sigo em frente", "Me sinto ansioso e incapaz de agir", "Busco distrações"]
        },
        {
            question: "Com que frequência você reflete sobre suas interações sociais para melhorar suas habilidades?",
            options: ["Muito frequentemente", "Frequentemente", "Às vezes", "Raramente", "Nunca"]
        }
    ];

    const questionContainer = document.getElementById("questionContainer");

    questions.forEach((q, index) => {
        const questionElement = document.createElement('div');
        questionElement.innerHTML = `<p>${index + 1}. ${q.question}</p>`;
        
        q.options.forEach(option => {
            questionElement.innerHTML += `<label><input type="radio" name="question${index}" value="${option}" required> ${option}</label><br>`;
        });
        
        questionContainer.appendChild(questionElement);
    });

    document.getElementById("testForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const results = evaluateResponses();
        document.getElementById("resultContainer").innerHTML = results;
    });

    function evaluateResponses() {
        const responses = [];
        for (let i = 0; i < questions.length; i++) {
            const answer = document.querySelector(`input[name="question${i}"]:checked`);
            if (answer) {
                responses.push(answer.value);
            }
        }
        
        let evaluation = "";

        // Exemplo simples de análise
        if (responses.includes("Muito desconfortável") || responses.includes("Evito a situação")) {
            evaluation += "<p>Você pode estar enfrentando desafios em interações sociais.</p>";
        } else {
            evaluation += "<p>Você parece confortável em ambientes sociais.</p>";
        }
        
        if (responses.includes("Não muito boa") || responses.includes("Péssima")) {
            evaluation += "<p>Considerar desenvolver habilidades de empatia e escuta ativa pode ser útil.</p>";
        } else {
            evaluation += "<p>Você demonstra uma boa capacidade de compreender os outros.</p>";
        }

        if (responses.includes("Muito ansioso") || responses.includes("Fico chateado e não falo mais")) {
            evaluation += "<p>A ansiedade em interações pode afetar suas oportunidades sociais e profissionais.</p>";
        }

        return evaluation;
    }
});
