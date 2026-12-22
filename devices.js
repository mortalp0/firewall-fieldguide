const devices = [
  {
    "id": "fg-fg-fwf-30g",
    "model": "FG/FWF-30G",
    "series": "30G",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 570.0,
        "unit": "Mbps",
        "display": "570 Mbps"
      },
      "threatProtection": {
        "value": 500.0,
        "unit": "Mbps",
        "display": "500 Mbps"
      },
      "ips": {
        "value": 800.0,
        "unit": "Mbps",
        "display": "800 Mbps"
      },
      "firewall": {
        "raw": "4/ 4/ 3.9 Gbps",
        "sortValue": 4.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "600 000"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-30g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-30g-series-qsg"
    }
  },
  {
    "id": "fg-fg-fwf-40f",
    "model": "FG/FWF-40F",
    "series": "40F",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 800.0,
        "unit": "Mbps",
        "display": "800 Mbps"
      },
      "threatProtection": {
        "value": 600.0,
        "unit": "Mbps",
        "display": "600 Mbps"
      },
      "ips": {
        "value": 1.0,
        "unit": "Gbps",
        "display": "1 Gbps"
      },
      "firewall": {
        "raw": "5 / 5 / 5 Gbps",
        "sortValue": 5.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "700 000"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "5x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-40f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/7.2.7/hardware-acceleration/965349/fortigate-40f-fast-path-architecture"
    }
  },
  {
    "id": "fg-fg-fwf-50g",
    "model": "FG/FWF-50G",
    "series": "50G",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 1.25,
        "unit": "Gbps",
        "display": "1.25 Gbps"
      },
      "threatProtection": {
        "value": 1.1,
        "unit": "Gbps",
        "display": "1.1 Gbps"
      },
      "ips": {
        "value": 2.25,
        "unit": "Gbps",
        "display": "2.25 Gbps"
      },
      "firewall": {
        "raw": "5 / 5 / 4 Gbps",
        "sortValue": 5.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "720 000"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "5x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-50g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-50g-51g-quickstart-guide"
    }
  },
  {
    "id": "fg-fg-fwf-60f",
    "model": "FG/FWF-60F",
    "series": "60F",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 1.0,
        "unit": "Gbps",
        "display": "1 Gbps"
      },
      "threatProtection": {
        "value": 700.0,
        "unit": "Mbps",
        "display": "700 Mbps"
      },
      "ips": {
        "value": 1.4,
        "unit": "Gbps",
        "display": "1.4 Gbps"
      },
      "firewall": {
        "raw": "10/10/6 Gbps",
        "sortValue": 10.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "700 000"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "10x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-60f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-fortiwifi-40f-3g4g-60f-series"
    }
  },
  {
    "id": "fg-fg-70f",
    "model": "FG-70F",
    "series": "70F",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 1.0,
        "unit": "Gbps",
        "display": "1 Gbps"
      },
      "threatProtection": {
        "value": 800.0,
        "unit": "Mbps",
        "display": "800 Mbps"
      },
      "ips": {
        "value": 1.4,
        "unit": "Gbps",
        "display": "1.4 Gbps"
      },
      "firewall": {
        "raw": "10 / 10 / 6 Gbps",
        "sortValue": 10.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "1.5 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "10x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-70f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-70f-quick-start-guide"
    }
  },
  {
    "id": "fg-fg-fwf-70g",
    "model": "FG/FWF-70G",
    "series": "70G",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 1.5,
        "unit": "Gbps",
        "display": "1.5 Gbps"
      },
      "threatProtection": {
        "value": 1.3,
        "unit": "Gbps",
        "display": "1.3 Gbps"
      },
      "ips": {
        "value": 2.5,
        "unit": "Gbps",
        "display": "2.5 Gbps"
      },
      "firewall": {
        "raw": "10 / 10 / 10 Gbps",
        "sortValue": 10.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "1.4 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "10x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-70g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-70g-71g-quick-start-guide"
    }
  },
  {
    "id": "fg-fg-fwf-80f",
    "model": "FG/FWF-80F",
    "series": "80F",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 1.0,
        "unit": "Gbps",
        "display": "1 Gbps"
      },
      "threatProtection": {
        "value": 900.0,
        "unit": "Mbps",
        "display": "900 Mbps"
      },
      "ips": {
        "value": 1.4,
        "unit": "Gbps",
        "display": "1.4 Gbps"
      },
      "firewall": {
        "raw": "10 / 10 / 7 Gbps",
        "sortValue": 10.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "1.5 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "8x GE RJ45, 2x Shared Port Pairs"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-fortiwifi-80f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-80f-series-quickstart-guide"
    }
  },
  {
    "id": "fg-fg-90g",
    "model": "FG-90G",
    "series": "90G",
    "formFactor": "Desktop",
    "performance": {
      "ngfw": {
        "value": 2.5,
        "unit": "Gbps",
        "display": "2.5 Gbps"
      },
      "threatProtection": {
        "value": 2.2,
        "unit": "Gbps",
        "display": "2.2 Gbps"
      },
      "ips": {
        "value": 4.5,
        "unit": "Gbps",
        "display": "4.5 Gbps"
      },
      "firewall": {
        "raw": "28 / 28 / 27.9 Gbps",
        "sortValue": 28.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "3 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "8x GE RJ45, 2× 10GE Shared Port Pairs"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=1",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-90g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-90g-series-quickstart-guide"
    }
  },
  {
    "id": "fg-fg-120g",
    "model": "FG-120G",
    "series": "120G",
    "formFactor": "1 RU",
    "performance": {
      "ngfw": {
        "value": 3.1,
        "unit": "Gbps",
        "display": "3.1 Gbps"
      },
      "threatProtection": {
        "value": 2.8,
        "unit": "Gbps",
        "display": "2.8 Gbps"
      },
      "ips": {
        "value": 5.3,
        "unit": "Gbps",
        "display": "5.3 Gbps"
      },
      "firewall": {
        "raw": "39 / 39 / 28 Gbps",
        "sortValue": 39.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "3 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4× 10 GE SFP+, 18x GE RJ45, 8x GE SFP"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-120g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-120g-series-qsg"
    }
  },
  {
    "id": "fg-fg-200g",
    "model": "FG-200G",
    "series": "200G",
    "formFactor": "1 RU",
    "performance": {
      "ngfw": {
        "value": 7.0,
        "unit": "Gbps",
        "display": "7 Gbps"
      },
      "threatProtection": {
        "value": 6.0,
        "unit": "Gbps",
        "display": "6 Gbps"
      },
      "ips": {
        "value": 9.0,
        "unit": "Gbps",
        "display": "9 Gbps"
      },
      "firewall": {
        "raw": "39 / 39 / 26.5 Gbps",
        "sortValue": 39.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "11 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "8× 10 GE SFP+, 8× 5GE RJ45, 10x GE RJ45, 4x GE SFP"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-200g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-200g-series-qsg"
    }
  },
  {
    "id": "fg-fg-400g",
    "model": "FG-400G",
    "series": "400G",
    "formFactor": "1 RU",
    "performance": {
      "ngfw": {
        "value": 14.0,
        "unit": "Gbps",
        "display": "14 Gbps"
      },
      "threatProtection": {
        "value": 13.0,
        "unit": "Gbps",
        "display": "13 Gbps"
      },
      "ips": {
        "value": 25.0,
        "unit": "Gbps",
        "display": "25 Gbps"
      },
      "firewall": {
        "raw": "164 / 163 / 145 Gbps",
        "sortValue": 164.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "28 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4× 25GE SFP28, 4× 10GE SFP+, 16x GE SFP, 8x 5GE RJ45, 1× 2.5GE RJ45, 1x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-400g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-400g-series-quickstart-guide"
    }
  },
  {
    "id": "fg-fg-700g",
    "model": "FG-700G",
    "series": "700G",
    "formFactor": "1 RU",
    "performance": {
      "ngfw": {
        "value": 29.0,
        "unit": "Gbps",
        "display": "29 Gbps"
      },
      "threatProtection": {
        "value": 26.0,
        "unit": "Gbps",
        "display": "26 Gbps"
      },
      "ips": {
        "value": 38.0,
        "unit": "Gbps",
        "display": "38 Gbps"
      },
      "firewall": {
        "raw": "164 / 163 / 145 Gbps",
        "sortValue": 164.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "28 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4× 25GE SFP28, 4× 10GE SFP+, 16x GE SFP, 8x 5GE RJ45, 1× 2.5GE RJ45, 1x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-700g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-700g-series-quickstart-guide"
    }
  },
  {
    "id": "fg-fg-900g",
    "model": "FG-900G",
    "series": "900G",
    "formFactor": "1 RU",
    "performance": {
      "ngfw": {
        "value": 31.0,
        "unit": "Gbps",
        "display": "31 Gbps"
      },
      "threatProtection": {
        "value": 30.0,
        "unit": "Gbps",
        "display": "30 Gbps"
      },
      "ips": {
        "value": 42.0,
        "unit": "Gbps",
        "display": "42 Gbps"
      },
      "firewall": {
        "raw": "164 / 163 / 153 Gbps",
        "sortValue": 164.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "28 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4× 25 GE SFP28, 4× 10 GE SFP+, 1× 2.5GE RJ45, 8 x GE SFP, 17x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-900g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fg-900g-series-qsg"
    }
  },
  {
    "id": "fg-1800f",
    "model": "FG-1800F",
    "series": "1800F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 17,
        "unit": "Gbps",
        "display": "17 Gbps"
      },
      "threatProtection": {
        "value": 15,
        "unit": "Gbps",
        "display": "15 Gbps"
      },
      "ips": {
        "value": 22,
        "unit": "Gbps",
        "display": "22 Gbps"
      },
      "firewall": {
        "raw": "198 / 197 / 140 Gbps",
        "sortValue": 198.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "12 Million / 40 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x 100 GE QSFP28, 12x 25 GE SFP28, 2x10 GE SFP+, 8x GE SFP, 18x GE RJ45 (100 GE con FortiOS 7.4+)"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-1800f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-1800f-qsg-supplement"
    }
  },
  {
    "id": "fg-2600f",
    "model": "FG-2600F",
    "series": "2600F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 27,
        "unit": "Gbps",
        "display": "27 Gbps"
      },
      "threatProtection": {
        "value": 25,
        "unit": "Gbps",
        "display": "25 Gbps"
      },
      "ips": {
        "value": 31,
        "unit": "Gbps",
        "display": "31 Gbps"
      },
      "firewall": {
        "raw": "198 / 196 / 140 Gbps",
        "sortValue": 198.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "24 Million / 40 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x 100GE QSFP28/40GE QSFP+, 16x 25GE SFP28, 16x 10GE RJ45, 2x 10GE SFP+, 2x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-2600f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-2600f-quick-start-guide"
    }
  },
  {
    "id": "fg-3000f",
    "model": "FG-3000F",
    "series": "3000F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 34,
        "unit": "Gbps",
        "display": "34 Gbps"
      },
      "threatProtection": {
        "value": 33,
        "unit": "Gbps",
        "display": "33 Gbps"
      },
      "ips": {
        "value": 36,
        "unit": "Gbps",
        "display": "36 Gbps"
      },
      "firewall": {
        "raw": "397 / 389 / 221 Gbps",
        "sortValue": 397.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "70 Million / 230 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "6x 100GE QSFP28/40GE QSFP+, 16x 25GE SFP28, 16x 10GE RJ45, 2x 10GE RJ45 MGMT"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-3000f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3000f-quick-start-guide"
    }
  },
  {
    "id": "fg-3000g",
    "model": "FG-3000G",
    "series": "3000G",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 85,
        "unit": "Gbps",
        "display": "85 Gbps"
      },
      "threatProtection": {
        "value": 80,
        "unit": "Gbps",
        "display": "80 Gbps"
      },
      "ips": {
        "value": 90,
        "unit": "Gbps",
        "display": "90 Gbps"
      },
      "firewall": {
        "raw": "397 / 394 / 234 Gbps",
        "sortValue": 397.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "88 Million / 230 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "6x 100GE QSFP28/40GE QSFP+, 16x 25GE SFP28, 16x 10GE RJ45, 2x 10GE RJ45 MGMT"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-3000g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3000g-series-qsg"
    }
  },
  {
    "id": "fg-3200f",
    "model": "FG-3200F",
    "series": "3200F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 47,
        "unit": "Gbps",
        "display": "47 Gbps"
      },
      "threatProtection": {
        "value": 45,
        "unit": "Gbps",
        "display": "45 Gbps"
      },
      "ips": {
        "value": 63,
        "unit": "Gbps",
        "display": "63 Gbps"
      },
      "firewall": {
        "raw": "387 / 385 / 178.5 Gbps",
        "sortValue": 387.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "70 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x 400GE QSFP-DD, 12x 50GE SFP56, 4x 25GE SFP28, 2x 10GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=2",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-3200f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3200f-qsg"
    }
  },
  {
    "id": "fg-3500f",
    "model": "FG-3500F",
    "series": "3500F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 65,
        "unit": "Gbps",
        "display": "65 Gbps"
      },
      "threatProtection": {
        "value": 63,
        "unit": "Gbps",
        "display": "63 Gbps"
      },
      "ips": {
        "value": 72,
        "unit": "Gbps",
        "display": "72 Gbps"
      },
      "firewall": {
        "raw": "595 / 590 / 420 Gbps",
        "sortValue": 595.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "140 Million / 348 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "6x 100GE QSFP28/40GE QSFP+, 32x 25GE SFP28, 2x 10GE RJ45 MGMT"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-3500f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3500f-quickstart-guide"
    }
  },
  {
    "id": "fg-3500g",
    "model": "FG-3500G",
    "series": "3500G",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 115,
        "unit": "Gbps",
        "display": "115 Gbps"
      },
      "threatProtection": {
        "value": 105,
        "unit": "Gbps",
        "display": "105 Gbps"
      },
      "ips": {
        "value": 125,
        "unit": "Gbps",
        "display": "125 Gbps"
      },
      "firewall": {
        "raw": "595 / 590 / 420 Gbps",
        "sortValue": 595.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "179 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "2x 400GE QSFP-DD, 4x 100GE QSFP28, 30x 25GE SFP28, 2x 10GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-3500g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3500g-series-quickstart-guide"
    }
  },
  {
    "id": "fg-3700f",
    "model": "FG-3700F",
    "series": "3700F",
    "formFactor": "2 RU",
    "performance": {
      "ngfw": {
        "value": 80,
        "unit": "Gbps",
        "display": "80 Gbps"
      },
      "threatProtection": {
        "value": 75,
        "unit": "Gbps",
        "display": "75 Gbps"
      },
      "ips": {
        "value": 86,
        "unit": "Gbps",
        "display": "86 Gbps"
      },
      "firewall": {
        "raw": "589 / 589 / 420 Gbps",
        "sortValue": 589.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "140 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x 400GE QSFP-DD, 4x ULL 25GE SFP28, 20x 50GE SFP56, 2x 10GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-3700f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3700f-qsg"
    }
  },
  {
    "id": "fg-3800g",
    "model": "FG-3800G",
    "series": "3800G",
    "formFactor": "3 RU",
    "performance": {
      "ngfw": {
        "value": 210,
        "unit": "Gbps",
        "display": "210 Gbps"
      },
      "threatProtection": {
        "value": 200,
        "unit": "Gbps",
        "display": "200 Gbps"
      },
      "ips": {
        "value": 250,
        "unit": "Gbps",
        "display": "250 Gbps"
      },
      "firewall": {
        "raw": "795 / 793 / 453 Gbps",
        "sortValue": 795.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "210 Million / 450 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "4x 400GE, 6x 200GE QSFP56, 18x 50GE SFP56, 2x 10GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-3800g-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-3800g-quick-start-guide"
    }
  },
  {
    "id": "fg-4200f",
    "model": "FG-4200F",
    "series": "4200F",
    "formFactor": "3 RU",
    "performance": {
      "ngfw": {
        "value": 47,
        "unit": "Gbps",
        "display": "47 Gbps"
      },
      "threatProtection": {
        "value": 45,
        "unit": "Gbps",
        "display": "45 Gbps"
      },
      "ips": {
        "value": 52,
        "unit": "Gbps",
        "display": "52 Gbps"
      },
      "firewall": {
        "raw": "800 / 788 / 400 Gbps",
        "sortValue": 800.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "210 Million / 450 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "8x 100GE QSFP28/40GE QSFP+, 18x 25GE SFP28, 2x 25GE SFP28 HA, 2x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-4200f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-4200f-series-qsg-supplement"
    }
  },
  {
    "id": "fg-4400f",
    "model": "FG-4400F",
    "series": "4400F",
    "formFactor": "4 RU",
    "performance": {
      "ngfw": {
        "value": 82,
        "unit": "Gbps",
        "display": "82 Gbps"
      },
      "threatProtection": {
        "value": 75,
        "unit": "Gbps",
        "display": "75 Gbps"
      },
      "ips": {
        "value": 94,
        "unit": "Gbps",
        "display": "94 Gbps"
      },
      "firewall": {
        "raw": "1.15 / 1.14 / 0.50 Tbps",
        "sortValue": 1150.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "210 Million / 700 Million (Hyperscale)"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "12x 100GE QSFP28/40GE QSFP+, 20x 25GE SFP28, 2x GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-4400f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-4400f-series-supplement-qsg"
    }
  },
  {
    "id": "fg-4800f",
    "model": "FG-4800F",
    "series": "4800F",
    "formFactor": "4 RU",
    "performance": {
      "ngfw": {
        "value": 77,
        "unit": "Gbps",
        "display": "77 Gbps"
      },
      "threatProtection": {
        "value": 75,
        "unit": "Gbps",
        "display": "75 Gbps"
      },
      "ips": {
        "value": 87,
        "unit": "Gbps",
        "display": "87 Gbps"
      },
      "firewall": {
        "raw": "3.1 / 3.1 / 0.93 Tbps",
        "sortValue": 3100.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "280 Million / 1.8 Billion 6"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "8x 400GE, 12x 200GE QSFP56, 12x 50GE SFP56, 2x 10GE RJ45"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortigate-4800f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate/hardware/fortigate-4800f-quickstart-guide"
    }
  },
  {
    "id": "fg-7081f",
    "model": "FG-7081F",
    "series": "7081F",
    "formFactor": "12 RU",
    "performance": {
      "ngfw": {
        "value": 330,
        "unit": "Gbps",
        "display": "330 Gbps"
      },
      "threatProtection": {
        "value": 312,
        "unit": "Gbps",
        "display": "312 Gbps"
      },
      "ips": {
        "value": 405,
        "unit": "Gbps",
        "display": "405 Gbps"
      },
      "firewall": {
        "raw": "1.89 / 1.88 / 1.129 Tbps",
        "sortValue": 1890.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "600 Million"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "Según configuración"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-7000f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate-7000/hardware/fortigate-7081f-system-guide"
    }
  },
  {
    "id": "fg-7121f",
    "model": "FG-7121F",
    "series": "7121F",
    "formFactor": "16 RU",
    "performance": {
      "ngfw": {
        "value": 550,
        "unit": "Gbps",
        "display": "550 Gbps"
      },
      "threatProtection": {
        "value": 520,
        "unit": "Gbps",
        "display": "520 Gbps"
      },
      "ips": {
        "value": 675,
        "unit": "Gbps",
        "display": "675 Gbps"
      },
      "firewall": {
        "raw": "1.89 / 1.88 / 1.129 Tbps",
        "sortValue": 1890.0
      }
    },
    "capacity": {
      "concurrentSessions": {
        "display": "1 Billion"
      }
    },
    "hardware": {
      "interfaces": {
        "display": "Según configuración"
      }
    },
    "documentation": {
      "matrixUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/Fortinet_Product_Matrix.pdf#page=3",
      "datasheetUrl": "https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/pdf/fortigate-7000f-series.pdf",
      "guideUrl": "https://docs.fortinet.com/document/fortigate-7000/hardware/fortigate-7121f-system-guide"
    }
  }
];
