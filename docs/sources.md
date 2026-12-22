# Data provenance

Reviewed 22 December 2026 against the December 2026 [Fortinet Product Matrix](https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf), pages 1–3. Desktop families appear on page 1, 1 RU and 1800F through 3200F on page 2, and 3500F through 7121F on page 3. PDF viewers may ignore page fragments. The documentation list indexes these pages by model. It also links to [Product Compare](https://www.fortinet.com/products/product-compare).

NGFW uses Enterprise Mix with firewall, IPS and application control. Threat Protection adds malware protection. IPS is shown separately. Firewall sequences use 1518, 512 and 64 byte UDP packets. Sorting uses the first value. Decimal conversion uses 1000 Mbps per Gbps and 1000 Gbps per Tbps.

Session pairs show the standard value followed by a Hyperscale license figure. The 1800F requires FortiOS 7.4+ for 100 GE support. Shared port pairs cannot be counted as independent links. Modular chassis vary by configuration. Family summaries do not resolve every SKU or license.

For updates, compare each series and unit with the current matrix, check footnotes, update both numeric and display fields, review page links and rerun the README examples. The linked document may change in place.

## Hardware references

Each devices.js record links to a series data sheet, an official document and the matrix. See the [hardware library](https://docs.fortinet.com/product/fortigate/hardware) and [7000 system guides](https://docs.fortinet.com/product/fortigate-7000/hardware). The 40F link covers fast-path architecture. The 1800F, 4200F and 4400F link to supplements. The 7081F and 7121F share a data sheet and have separate system guides.

The hardware panels use the Interfaces section of each series sheet (typically page 7). For 3000F/G and 3500F, management ports follow the detailed sheets. For 4200F, two HA slots are listed separately from the other 18 SFP28 slots. The 70F family sheet illustrates a 71F. Shared connectors represent alternatives. Modular slots and AC bays indicate capacity, not installed modules. Cooling is symbolic. USB, indicators and service components are not exhaustively shown. Verify hardware revision and options before cabling.

## Physical panel layout

Port order and printed identifiers were checked against the local front/rear references and the hardware pages in the linked series sheets. Stacked pairs read down each column. Numbering restarts on each module. For the 7000F series see pages 7–8 and 10–11. The 7081F example uses FIM-7941F, the 7121F uses FIM-7921F and both illustrate FPM-7620F slots. Shared WAN sockets are physically separate but use the same logical link.

The illustrations are independent, not dimensioned installation drawings. Spacing, airflow, indicators and service controls are simplified. The 70F, 400G, 700G and 3800G images use related 71F, 401G, 701G and 3801G panels. Verify the exact SKU, revision and installed modules before connecting equipment.
