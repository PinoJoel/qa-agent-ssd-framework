# QA Agent & SSD Framework (Quality Gates + QMetry Export + Traceability Report)

[![SSD QA Framework CI](https://github.com/PinoJoel/qa-agent-ssd-framework/actions/workflows/ssd-ci.yml/badge.svg)](https://github.com/PinoJoel/qa-agent-ssd-framework/actions/workflows/ssd-ci.yml)
![Playwright](https://img.shields.io/badge/Playwright%20Test-2EAD33?style=flat-square&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![CI/CD](https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&logo=github-actions&logoColor=white)

Framework estructurado de **QA Automation bajo metodología SSD** diseñado para validar especificaciones de pruebas con *Quality Gates* automáticos, garantizar trazabilidad **Requisito → Caso de Prueba (`REQ → TC`)**, exportar matrices listas para **QMetry / Jira** y generar reportes HTML ejecutivos en cada corrida de **GitHub Actions**.

---

## 🎯 Cobertura de Pruebas (Quality Gates)

| ID | Escenario | Tipo | Validación Principal |
| :--- | :--- | :--- | :--- |
| **SSD-01** | Validación integral de especificación financiera | Quality Gate | 100% cobertura `REQ → TC`, sin errores de estructura |
| **SSD-02** | Detección de caso de prueba huérfano (`REQ-999`) | Negativo / Trazabilidad | Bloquea especificación si un `TC` apunta a un requisito inexistente |
| **SSD-03** | Detección de IDs duplicados | Negativo / Integridad | Impide colisiones de identificadores antes de subir a QMetry |
| **SSD-04** | Exportación CSV compatible con QMetry / Jira | Artefacto | Genera archivo CSV estructurado con pasos y resultados esperados |
| **SSD-05** | Generación de Reporte HTML de Trazabilidad | Reporte Ejecutivo | Genera dashboard HTML oscuro con métricas de cobertura |

---

## 🗂️ Arquitectura del Proyecto

```text
qa-agent-ssd-framework/
├── .github/workflows/
│   └── ssd-ci.yml                   # Pipeline CI/CD + subida de reportes HTML y CSV
├── specs/
│   └── credit_module.spec.json      # Especificación SSD de módulo crediticio (demo)
├── src/
│   ├── validator.js                 # Motor de Quality Gates y métricas de cobertura
│   ├── reportGenerator.js           # Exportador QMetry CSV + Reporte HTML ejecutivo
│   └── cli.js                       # CLI para generar artefactos en local o CI
├── tests/
│   └── ssd-framework.spec.js        # Suite automatizada de validación del framework
├── playwright.config.js
└── package.json
```

---

## 🚀 Cómo ejecutar localmente

```bash
# 1. Clonar el repositorio
git clone https://github.com/PinoJoel/qa-agent-ssd-framework.git
cd qa-agent-ssd-framework

# 2. Instalar dependencias
npm install

# 3. Ejecutar las pruebas de Quality Gates
npm test

# 4. Generar CSV para QMetry y Reporte HTML de Trazabilidad
npm run generate:report
```

---

👨‍💻 **Autor:** [Joel Pino](https://www.linkedin.com/in/pinojoe/) — QA Automation Engineer & SDET
