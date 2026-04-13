        const humanScoreSpan = document.getElementById('human-score');
        const computerScoreSpan = document.getElementById('computer-score');
        const resultadoEl = document.getElementById('resultado');
        
        
        let vitoriasUsuario = 0;
        let vitoriasComputador = 0;
        let empates = 0;

        function jogar(escolhaUsuario) {
            const opcoes = ['pedra', 'papel', 'tesoura'];
            const escolhaComputador = opcoes[Math.floor(Math.random() * opcoes.length)];

            let resultado = '';

            if (escolhaUsuario === escolhaComputador) {
                empates++;
                resultadoEl.innerHTML = 'Empate!';
            } else if (
                (escolhaUsuario === 'pedra' && escolhaComputador === 'tesoura') ||
                (escolhaUsuario === 'papel' && escolhaComputador === 'pedra') ||
                (escolhaUsuario === 'tesoura' && escolhaComputador === 'papel')
            ) {
                
                vitoriasUsuario++;
                humanScoreSpan.innerHTML = vitoriasUsuario;
                resultadoEl.innerHTML = 'Você venceu!';
            } else {
                
                vitoriasComputador++;
                computerScoreSpan.innerHTML = vitoriasComputador;
                resultadoEl.innerHTML = 'Você perdeu!';
            }

            ;
            


            


        
        }
        
        
        
