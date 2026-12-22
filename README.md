# Fieldguide · FortiGate comparison and sizing

**[Open Fieldguide in your browser](https://mortalp0.github.io/firewall-fieldguide/)** · Spanish interface · No installation required

I built this tool while working in cybersecurity pre-sales. A question that comes up early in a conversation is whether an appliance can handle the expected traffic with security services enabled. Looking up raw firewall speed alone leaves that question open. Fieldguide puts NGFW and Threat Protection figures next to interface and session limits so I can shortlist models and explain what still needs checking.

![Spanish catalog with performance filters](docs/catalog.png)

## Run locally

Download the folder and open index.html in a modern browser. The Spanish interface works offline. Only manufacturer links require internet access. Alternatively, run `python -m http.server 8000 --bind 127.0.0.1` inside this directory and open http://127.0.0.1:8000/. Relative paths support static hosting under a GitHub Pages project path. No build or account is required.

## Try a comparison

Set the NGFW minimum to 2500 Mbps. Search for 90G, add it to the comparison and choose 120G and 200G in the remaining slots. Toggle “Solo diferencias” to hide identical values. Check the port types before assuming an existing uplink can be reused.

![Three appliances compared in dark mode](docs/compare.png)

## Explore hardware

Choose **Ver hardware** on any card. Switch between **Frontal** and **Posterior**, then select a component with a click or Tab and Enter. For example, compare the shared WAN media on the 90G with the dedicated FortiLink slots on the 200G. Press Escape to return to the catalog.

![Numbered interactive hardware panel for the 200G](docs/hardware.png)

hardware.js draws numbered connectors locally in panel order. Use + and − to zoom and scroll within the panel. Select an individual connector to inspect its medium and, on modular systems, its slot. The diagrams cover selected components of the base FG configurations. Open the linked guide for installation.

## Estimate a site's traffic

In “Dimensionamiento”, enter simultaneous users, Mbps per user, active WAN rates separated by + and a percentage allowance. The example gives 100 × 5 × 1.20 = 600 Mbps. Both NGFW and Threat Protection must reach that threshold. The first three matches appear in ascending NGFW order. Site type labels the estimate and has no hidden multiplier.

The WAN check compares the same target with the sum of active links. It assumes traffic can be distributed across links. Exclude standby circuits. A single flow may still be limited by one circuit. Replace example inputs with measured demand. Validate traffic direction, east-west load, TLS inspection, VPN, session churn, port availability, HA failover and growth separately.

## Implementation

- index.html and styles.css define responsive views, compact layout and light/dark themes.
- devices.js provides a local snapshot of 27 model families as a classic script for file-based use.
- app.js normalizes units, filters records, renders comparison rows and calculates estimates using browser APIs. Only display preferences use local storage.
- docs/ holds screenshots and [source notes](docs/sources.md). icon.svg is the tab icon.

Data comes from the [Fortinet Product Matrix](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf). The catalog covers selected families. Lab results depend on test conditions and do not guarantee production throughput. Future work includes automated snapshot comparisons, individual SKU validation and a failover scenario.

## Author

[Manuel Eduardo Pabón Rodrigo](https://www.linkedin.com/in/mpabonr/) · [GitHub](https://github.com/mortalp0)

Biomedical engineer working in technical sales. I designed the original lookup, comparison and sizing workflow based on my pre-sales experience. This portfolio edition was adapted with AI assistance.

Independent project. Fortinet and FortiGate are trademarks of Fortinet, Inc. This project is unaffiliated with Fortinet and has no vendor sponsorship or endorsement. Estimates are preliminary and require professional validation.

## License

The project is available under the [MIT License](LICENSE). Third-party trademarks and linked manufacturer documents remain subject to their respective terms.
