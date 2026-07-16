import Menu from "../components/menu";
import Rodape from "../components/rodape";
import Whats from "../components/whats";
import styles from "../styles/Index.module.css";
import React, { useState } from "react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function Home() {
  return (
    <>
      <Menu />
      <a id="banner"></a>
      <section className={styles.backgroundBanner}>
        <div className={styles.glow}></div>
        <div className={styles.grid}></div>

        <div className={styles.interno}>
          <div className={styles.box}>
            <span className={styles.badge}>
              MOV.LOG • TRANSPORTE • LOGÍSTICA
            </span>

            <h1>
              Mais do que
              <span> transporte,</span>
              <br />
              entregamos crescimento.
            </h1>
            <a
              href="https://wa.me/5554991429243"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.botao}
            >
              Solicite uma proposta personalizada
            </a>
          </div>

          <div
            className={styles.box}
            style={{
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src="/static/images/blog.png"
              className={styles.truck}
              alt="Caminhão moderno branco realizando transporte rodoviário em rodovia brasileira, fotografia publicitária premium."
            />
          </div>
        </div>
      </section>

      <section className={styles.background}>
        <div className={styles.interno}>
          {/* Conteúdo */}
          <div className={styles.box}>
            <span className={styles.label}>Mov.Log</span>

            <h1>
              Mais do que transporte,
              <br />
              entregamos crescimento.
            </h1>

            <h2>
              A Mov.Log é o parceiro logístico que conecta sua empresa ao
              futuro, com segurança, agilidade e transparência em cada entrega.
            </h2>

            <ul className={styles.lista}>
              <li>
                <span></span>
                Transporte
              </li>

              <li>
                <span></span>
                Cross Docking
              </li>

              <li>
                <span></span>
                Operador Logístico
              </li>

              <li>
                <span></span>
                Rastreamento 24h
              </li>

              <li>
                <span></span>
                Frota moderna
              </li>
            </ul>

            <Link legacyBehavior href="https://wa.me/5554991429243">
              <a
                target="_blank"
                rel="noopener noreferrer"
                className={styles.botao}
              >
                Solicite uma proposta personalizada
              </a>
            </Link>
          </div>

          {/* Imagem */}
          <div className={styles.boxImagem}>
            <div className={styles.glow}></div>

            <img
              src="/static/images/blog.png"
              alt="Caminhão moderno da Mov.Log em centro logístico"
              className={styles.imagemHero}
            />
          </div>
        </div>
      </section>
      <section className={styles.background2}>
        <div className={styles.interno}>
          <div className={styles.trustBar}>
            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>✓</div>
              <span>Frota moderna</span>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>✓</div>
              <span>Rastreamento 24h</span>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>✓</div>
              <span>Cobertura Nacional</span>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>✓</div>
              <span>Motoristas certificados</span>
            </div>

            <div className={styles.trustItem}>
              <div className={styles.trustIcon}>✓</div>
              <span>Atendimento dedicado</span>
            </div>
          </div>
        </div>
      </section>
      <section id="operacoes" />
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.operacoes}>
            <div className={styles.operacoesTitulo}>
              <h2>Nossas Principais Operações</h2>

              <p>
                Na Mov.Log, entendemos que o transporte é muito mais do que
                mover cargas é mover resultados. Atendemos indústrias,
                distribuidores e empresas de todo o Brasil que precisam de
                entregas seguras, ágeis e previsíveis, seja para rotas regulares
                ou operações especiais.
              </p>
            </div>

            <div className={styles.operacoesArea}>
              <div className={`${styles.opCard} ${styles.op1}`}>
                <h3>Transporte Nacional</h3>
                <p>
                  Frota moderna e confiável para entregas seguras e pontuais em
                  todo o território brasileiro.
                </p>
              </div>

              <div className={`${styles.opCard} ${styles.op2}`}>
                <h3>Crossdocking e Transferências</h3>
                <p>Agilidade na movimentação e distribuição de mercadorias.</p>
              </div>

              <div className={`${styles.opCard} ${styles.op3}`}>
                <h3>Fretes Emergenciais</h3>
                <p>Resposta imediata para demandas críticas.</p>
              </div>

              <div className={styles.operacaoImagem}>
                <img
                  src="/static/images/blog.png"
                  alt="Centro logístico Mov.Log"
                />
              </div>
              {/*
              Fotografia corporativa extremamente realista de uma empilhadeira movimentando pallets próximos a um caminhão em um centro logístico moderno. Ambiente limpo e organizado, operadores trabalhando naturalmente, iluminação diurna, arquitetura industrial contemporânea, pallets organizados, aparência premium, cores neutras, sem efeito cinematográfico, sem HDR exagerado, sem render 3D, fotografia publicitária de uma empresa de logística.
              */}

              <div className={`${styles.opCard} ${styles.op4}`}>
                <h3>Drop & Hook</h3>
                <p>Maior eficiência nas operações de carga.</p>
              </div>

              <div className={`${styles.opCard} ${styles.op5}`}>
                <h3>Operador Logístico</h3>
                <p>Gestão completa integrada ao seu negócio.</p>
              </div>
            </div>

            <div className={styles.operacoesFooter}>
              <p>
                Todas as nossas operações contam com{" "}
                <strong>
                  rastreamento em tempo real, relatórios automáticos e suporte
                  dedicado
                </strong>{" "}
                para sua total tranquilidade.
              </p>

              <Link legacyBehavior href="https://wa.me/5554991429243">
                <a className={styles.botao} target="_blank">
                  Quero entregas seguras, ágeis e previsíveis!
                </a>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.mapaSection}>
            <div className={styles.mapaTitulo}>
              <span>
                Segurança assegurada • Eficiência e pontualidade • Transparência
                24/7 • Redução de custos
              </span>

              <h2>
                Cada entrega é uma extensão do seu negócio e da sua reputação.
              </h2>

              <p>Por isso, cuidamos de cada detalhe como se fosse nosso.</p>
            </div>

            <div className={styles.mapaArea}>
              <div className={`${styles.node} ${styles.nodeTop}`}>
                <h3>Segurança assegurada</h3>
                <p>Cada entrega representa sua marca.</p>
              </div>

              <div className={`${styles.node} ${styles.nodeLeft}`}>
                <h3>Reputação preservada</h3>
                <p>Compromisso com sua credibilidade.</p>
              </div>

              <div className={styles.nodeCenter}>
                <img
                  src="/static/images/blog.png"
                  alt="Motoristas conferindo carga"
                />
              </div>
              {/*
              Fotografia publicitária extremamente realista de um motorista conferindo a carga juntamente com outro colaborador utilizando um tablet ao lado de um caminhão em um centro logístico moderno. Ambiente industrial limpo, uniforme profissional, pallets organizados, iluminação natural, clima corporativo, aparência premium, sem HDR exagerado, sem efeito cinematográfico, sem render 3D, fotografia institucional de uma empresa de logística moderna.
              */}

              <div className={`${styles.node} ${styles.nodeRight}`}>
                <h3>Transparência 24/7</h3>
                <p>Tratamos cada item com zelo.</p>
              </div>

              <div className={`${styles.node} ${styles.nodeBottomLeft}`}>
                <h3>Eficiência e pontualidade</h3>
                <p>Cada entrega representa sua marca.</p>
              </div>

              <div className={`${styles.node} ${styles.nodeBottomRight}`}>
                <h3>Redução de custos</h3>
                <p>Compromisso com sua credibilidade.</p>
              </div>

              <div className={styles.lineTop}></div>
              <div className={styles.lineLeft}></div>
              <div className={styles.lineRight}></div>
              <div className={styles.lineBottomLeft}></div>
              <div className={styles.lineBottomRight}></div>
            </div>

            <Link legacyBehavior href="https://wa.me/5554991429243">
              <a target="_blank" className={styles.botao}>
                Quero cuidar da minha reputação
              </a>
            </Link>
          </div>
        </div>
      </section>
      <section className={styles.background2}>
        <div className={styles.interno}>
          <div className={styles.sucessoImagem}>
            <img
              src="/static/images/blog.png"
              alt="Central logística Mov.Log"
            />
          </div>
          {/*
          Fotografia corporativa extremamente realista de uma equipe acompanhando entregas em uma central logística moderna. Profissionais utilizando computadores, múltiplos monitores exibindo mapas de transporte e rastreamento de cargas, ambiente limpo, iluminação natural, escritório contemporâneo, aparência premium, sem efeito cinematográfico, sem HDR exagerado, sem render 3D, fotografia institucional de uma empresa de logística.
          */}

          <div className={styles.sucessoConteudo}>
            <span className={`${styles.label} `}>
              Compromisso com o sucesso
            </span>

            <h2 className="text-[#ffffff]">
              Compromisso com o sucesso do cliente
            </h2>

            <p className="text-[#ffffff]">
              A Mov.Log garante entregas seguras, rastreáveis e dentro do prazo.
              Caso qualquer imprevisto ocorra, nossa equipe intervém
              imediatamente com planos de contingência, assegurando a solução
              mais rápida e eficiente.
            </p>

            <div className={styles.timeline}>
              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div>
                  <h3>Entregas seguras</h3>
                  <p>Proteção e integridade da carga.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div>
                  <h3>Rastreabilidade</h3>
                  <p>Monitoramento em tempo real.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div>
                  <h3>Intervenção rápida</h3>
                  <p>Equipe ativa em imprevistos.</p>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div>
                  <h3>Contingência eficiente</h3>
                  <p>Soluções rápidas e eficazes.</p>
                </div>
              </div>
            </div>

            <div className={styles.garantiaCard}>
              <h3>Garantia de satisfação</h3>
              <p>
                Seu transporte é acompanhado de ponta a ponta e você tem total
                transparência em cada etapa.
              </p>
            </div>

            <Link legacyBehavior href="https://wa.me/5554991429243">
              <a className={styles.botao} target="_blank">
                Quero entregas seguras, rastreáveis e dentro do prazo!
              </a>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.box}>
            <span className={styles.label}>Localização Estratégica</span>

            <h2>Matriz em Caxias do Sul — RS</h2>

            <div className={styles.localCard}>
              <h3>Acesso Regional</h3>
              <p>
                Fácil acesso às principais regiões do Estado do Rio Grande do
                Sul, permitindo operações ágeis e eficientes em todo o
                território gaúcho.
              </p>
            </div>

            <div className={styles.localCard}>
              <h3>Conexão Nacional</h3>
              <p>
                Localização privilegiada para alcançar as regiões Noroeste,
                Norte, Centro-Oeste e Sul do país com rapidez e eficiência
                operacional.
              </p>
            </div>

            <div className={styles.localCard}>
              <h3>Rodovias Principais</h3>
              <p>
                Rápido e fácil deslocamento às principais rodovias como BR-116 e
                BR-470, garantindo agilidade nas rotas de distribuição.
              </p>
            </div>
          </div>
          {/*Colocar mapa do Brasil */}
          <div className={styles.mapaBrasil}>
            <div className={styles.mapa}>
              <img
                src="/static/images/blog.png"
                alt="Mapa do Brasil"
                className={styles.mapaImagem}
              />

              <svg className={styles.rotas} viewBox="0 0 700 700">
                <circle className={styles.caxias} cx="355" cy="520" r="8" />

                <line
                  className={styles.rota}
                  x1="355"
                  y1="520"
                  x2="470"
                  y2="520"
                />

                <line
                  className={styles.rota}
                  x1="355"
                  y1="520"
                  x2="480"
                  y2="410"
                />

                <text x="490" y="525">
                  BR-116
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>
      <section id="diferenciais" />
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.cargaSection}>
            <div className={styles.cargaTitulo}>
              <span className={styles.label}>Mov.Log</span>
              <h2>Sua carga merece confiança</h2>
            </div>

            <div className={styles.cargaBanner}>
              <img
                src="/static/images/blog.png"
                alt="Carga sendo lacrada antes da viagem"
              />
            </div>
            {/*
            Fotografia publicitária extremamente realista de uma carga sendo lacrada antes da viagem por um operador utilizando equipamentos de proteção individual ao lado de um caminhão moderno. Centro logístico limpo e organizado, pallets alinhados, iluminação natural, ambiente corporativo premium, aparência profissional, sem HDR exagerado, sem efeito cinematográfico, sem render 3D, fotografia comercial de uma empresa de logística.
            */}

            <div className={styles.cargaGrid}>
              <div className={styles.cargaCard}>
                <h3>Suporte dedicado</h3>
                <p>
                  Atendimento focado em resolver suas necessidades específicas.
                </p>
              </div>

              <div className={styles.cargaCard}>
                <h3>Acompanhamento real</h3>
                <p>Visibilidade completa do processo do início ao fim.</p>
              </div>

              <div className={styles.cargaCard}>
                <h3>Pontualidade</h3>
                <p>Entregas pontuais para manter seu projeto no cronograma.</p>
              </div>

              <div className={styles.cargaCard}>
                <h3>Garantia de proteção</h3>
                <p>Segurança e confiança em todas as etapas do serviço.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.background2}>
        <div className={styles.interno}>
          <div className={styles.coberturaMapa}>
            <div className={styles.mapa}>
              <img
                src="/static/images/blog.png"
                width="700"
                height="700"
                className={styles.mapaImagem}
              />

              <div className={styles.mapGlow}></div>
            </div>
          </div>

          <div className={styles.box}>
            <span className={styles.label}>Regiões de Atuação</span>

            <h2>Cobertura Nacional Estratégica</h2>

            <h2>
              Com uma extensa rede de operações, garantimos que suas cargas
              cheguem ao destino com segurança e pontualidade, independentemente
              da localidade no território brasileiro.
            </h2>

            <div className={styles.coberturaCard}>
              <h3>Importante</h3>

              <p>
                Em regiões onde a disponibilidade de cargas para retorno pode
                ser limitada, recomendamos uma análise prévia para assegurar a
                viabilidade logística e otimizar custos operacionais.
              </p>
            </div>

            <p className={styles.obs}>
              Essa avaliação estratégica visa garantir o melhor planejamento
              logístico para sua operação, maximizando eficiência e minimizando
              custos desnecessários.
            </p>
          </div>
        </div>
      </section>
      <section id="tecnologia" />
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.gestaoImagem}>
            <div className={styles.deviceFrame}>
              <img
                src="/static/images/blog.png"
                className={styles.imgFront}
                alt="Sistema logístico"
              />
              <img
                src="/static/images/blog.png"
                className={styles.imgBack}
                alt="Sistema logístico detalhado"
              />
            </div>
          </div>
          {/*
Imagem 01 — JPG (16:10)

Fotografia corporativa extremamente realista de uma mesa moderna de escritório de logística com notebook aberto exibindo um sistema de gestão logística e rastreamento de cargas, smartphone e tablet ao lado, ambiente clean, iluminação natural, aparência premium, sem mockup 3D, sem HDR exagerado, sem efeito cinematográfico.

Imagem 02 — JPG (16:10)

A mesma composição da imagem anterior, porém mostrando outra tela do sistema logístico, com indicadores, mapa de rastreamento e painel de pedidos atualizado. Manter exatamente o mesmo enquadramento e iluminação para permitir uma transição suave no hover. Sem mockup 3D, fotografia corporativa extremamente realista.
*/}
          <div className={styles.gestaoConteudo}>
            <span className={styles.label}>Sistema de Gestão</span>

            <h2>Tecnologia que transforma a experiência logística</h2>

            <div className={styles.gestaoGrid}>
              <div className={styles.gestaoCard}>
                <h3>Atendimento Ágil</h3>
                <p>
                  Redução significativa de erros nos pedidos e entregas mais
                  rápidas através de processos automatizados.
                </p>
              </div>

              <div className={styles.gestaoCard}>
                <h3>Transparência Total</h3>
                <p>
                  Informações claras e atualizadas em tempo real sobre o status
                  de todos os pedidos.
                </p>
              </div>

              <div className={styles.gestaoCard}>
                <h3>Personalização</h3>
                <p>
                  Ofertas e soluções logísticas adaptadas às necessidades
                  específicas de cada cliente.
                </p>
              </div>

              <div className={styles.gestaoCard}>
                <h3>Preços Competitivos</h3>
                <p>
                  Gestão otimizada de recursos, resultando em custos
                  operacionais mais baixos e competitivos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.operadorGrid}>
            <div className={styles.operadorFoto}>
              <img src="/static/images/blog.png" alt="Operador Logístico" />
            </div>
            {/*Fotografia corporativa extremamente realista de uma equipe realizando expedição dentro de um centro de distribuição moderno. Profissionais conferindo mercadorias, utilizando coletores de dados e tablets, pallets organizados, caminhões ao fundo, iluminação natural, ambiente limpo, uniforme profissional, aparência premium, sem efeito cinematográfico, sem HDR exagerado, sem render 3D, fotografia institucional de logística.*/}

            <div className={styles.operadorInfo}>
              <span className={styles.label}>Operador Logístico Completo</span>

              <h2>Soluções de mão de obra interna que agregam valor</h2>

              <p>
                Nosso serviço de operador logístico com MO interna agrega valor
                real para o cliente, trazendo eficácia comprovada na operação de
                áreas internas e permitindo informações em tempo real das
                expedições de cargas.
              </p>

              <div className={styles.infoBox}>
                <h3>Visibilidade em Tempo Real</h3>
                <p>
                  Acompanhamento completo das entregas e gestão individual de
                  cada cliente para roteirização otimizada.
                </p>
              </div>

              <div className={styles.infoBox}>
                <h3>Equipe Qualificada</h3>
                <p>
                  Profissionais experientes em transporte de cargas, treinados
                  periodicamente para resultados eficientes.
                </p>
              </div>

              <div className={styles.beneficios}>
                <h3>Benefícios Operacionais</h3>

                <ul>
                  <li>Acompanhamento da carga full time</li>
                  <li>Atendimento ágil de ocorrências operacionais</li>
                  <li>Gestão de fretes extraordinários</li>
                  <li>Otimização de veículos e rotas</li>
                  <li>Desenvolvimento de indicadores de desempenho</li>
                  <li>Aumento de flexibilidade, eficiência e produtividade</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.background}>
        <div className={styles.interno}>
          <div className={styles.ctaFinal}>
            <div className={styles.ctaTexto}>
              <span className={styles.label}>Fale Conosco</span>

              <h2>
                Sua logística merece
                <br />
                mais eficiência.
              </h2>

              <p>
                Entre em contato com nossos especialistas para suas necessidades
                logísticas. Estamos prontos para ajudar!
              </p>

              <Link legacyBehavior href="https://wa.me/5554991429243">
                <a target="_blank" className={styles.botao}>
                  Solicitar proposta
                </a>
              </Link>
            </div>

            <div className={styles.ctaImagem}>
              <div className={styles.ctaGlow}></div>

              <img src="/static/images/blog.png" alt="Caminhão Mov.Log" />
            </div>
          </div>
        </div>
      </section>
      <section id="contato" />
      <section className={styles.background2}>
        <div className={styles.interno}>
          <div className={styles.contatoSection}>
            <div className={styles.contatoTitulo}>
              <h2>Fale Conosco</h2>
              <p>Nossa equipe está pronta para atender você.</p>
            </div>

            <div className={styles.contatoGrid}>
              <div className={styles.contatoCard}>
                <h3>Tiago Ramos</h3>
                <span>Comercial</span>
                <a href="tel:+5554991429243">(54) 99142-9243</a>
                <a
                  href="https://wa.me/5554991429243"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>

              <div className={styles.contatoCard}>
                <h3>Maicon Fin</h3>
                <span>Comercial</span>
                <a href="tel:+5554981348799">(54) 98134-8799</a>
                <a
                  href="https://wa.me/5554981348799"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>

              <div className={styles.contatoCard}>
                <h3>Jaine Meras</h3>
                <span>Comercial</span>
                <a href="tel:+5554984471413">(54) 98447-1413</a>
                <a
                  href="https://wa.me/5554984471413"
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className={styles.mapaContato}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3484.9808995671697!2d-51.1884235!3d-29.135753800000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951ea3a9dd639e07%3A0x7966e779e0f15229!2sMov.Log!5e0!3m2!1spt-BR!2sbr!4v1784234369395!5m2!1spt-BR!2sbr"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
      <Rodape />
      <Whats />
    </>
  );
}
