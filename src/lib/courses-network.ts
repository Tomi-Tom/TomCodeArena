import type { Challenge } from "./challenges";

export const networkChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1 – BEGINNER: IPv4 basics
  // ══════════════════════════════════════════════════════════
  {
    id: "net-validate-ipv4",
    title: "Validate IPv4 Address",
    difficulty: "1-beginner",
    category: "Networking",
    description:
      "Given a string, return true if it is a valid IPv4 address. A valid IPv4 address has exactly four octets separated by dots, each octet is a number between 0 and 255, and no leading zeros (except the number 0 itself).",
    examples: [
      'isValidIPv4("192.168.1.1") => true',
      'isValidIPv4("256.1.1.1") => false',
      'isValidIPv4("01.01.01.01") => false',
    ],
    constraints: ["Input is a non-empty string"],
    functionName: "isValidIPv4",
    starterCode: `function isValidIPv4(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: true, label: 'isValidIPv4("192.168.1.1")' },
      { input: ["0.0.0.0"], expected: true, label: 'isValidIPv4("0.0.0.0")' },
      { input: ["255.255.255.255"], expected: true, label: 'isValidIPv4("255.255.255.255")' },
      { input: ["256.1.1.1"], expected: false, label: 'isValidIPv4("256.1.1.1")' },
      { input: ["01.01.01.01"], expected: false, label: 'isValidIPv4("01.01.01.01")' },
      { input: ["1.2.3"], expected: false, label: 'isValidIPv4("1.2.3")' },
      { input: ["1.2.3.4.5"], expected: false, label: 'isValidIPv4("1.2.3.4.5")' },
      { input: ["abc.def.ghi.jkl"], expected: false, label: 'isValidIPv4("abc.def.ghi.jkl")' },
    ],
  },
  {
    id: "net-ipv4-to-binary",
    title: "IPv4 to Binary String",
    difficulty: "1-beginner",
    category: "Networking",
    description:
      "Given a valid IPv4 address string, return its 32-bit binary representation as a string of 1s and 0s (no separators).",
    examples: [
      'ipToBinary("192.168.1.1") => "11000000101010000000000100000001"',
    ],
    constraints: ["Input is always a valid IPv4 address"],
    functionName: "ipToBinary",
    starterCode: `function ipToBinary(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: "11000000101010000000000100000001", label: 'ipToBinary("192.168.1.1")' },
      { input: ["0.0.0.0"], expected: "00000000000000000000000000000000", label: 'ipToBinary("0.0.0.0")' },
      { input: ["255.255.255.255"], expected: "11111111111111111111111111111111", label: 'ipToBinary("255.255.255.255")' },
      { input: ["10.0.0.1"], expected: "00001010000000000000000000000001", label: 'ipToBinary("10.0.0.1")' },
    ],
  },
  {
    id: "net-binary-to-ipv4",
    title: "Binary String to IPv4",
    difficulty: "1-beginner",
    category: "Networking",
    description:
      "Given a 32-character binary string, convert it to a dotted-decimal IPv4 address string.",
    examples: [
      'binaryToIP("11000000101010000000000100000001") => "192.168.1.1"',
    ],
    constraints: ["Input is always a 32-character string of 0s and 1s"],
    functionName: "binaryToIP",
    starterCode: `function binaryToIP(bin) {\n  // Your code here\n}`,
    testCases: [
      { input: ["11000000101010000000000100000001"], expected: "192.168.1.1", label: 'binaryToIP("11000000...") => "192.168.1.1"' },
      { input: ["00000000000000000000000000000000"], expected: "0.0.0.0", label: 'binaryToIP("000...") => "0.0.0.0"' },
      { input: ["11111111111111111111111111111111"], expected: "255.255.255.255", label: 'binaryToIP("111...") => "255.255.255.255"' },
      { input: ["00001010000000000000000000000001"], expected: "10.0.0.1", label: 'binaryToIP("00001010...") => "10.0.0.1"' },
    ],
  },
  {
    id: "net-ipv4-octets",
    title: "Extract IPv4 Octets",
    difficulty: "1-beginner",
    category: "Networking",
    description:
      "Given a valid IPv4 address string, return an array of its four octets as numbers.",
    examples: ['getOctets("192.168.1.1") => [192, 168, 1, 1]'],
    constraints: ["Input is always a valid IPv4 address"],
    functionName: "getOctets",
    starterCode: `function getOctets(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: [192, 168, 1, 1], label: 'getOctets("192.168.1.1")' },
      { input: ["10.0.0.1"], expected: [10, 0, 0, 1], label: 'getOctets("10.0.0.1")' },
      { input: ["255.255.255.0"], expected: [255, 255, 255, 0], label: 'getOctets("255.255.255.0")' },
      { input: ["0.0.0.0"], expected: [0, 0, 0, 0], label: 'getOctets("0.0.0.0")' },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2 – NOVICE: IPv6 & MAC addresses
  // ══════════════════════════════════════════════════════════
  {
    id: "net-validate-ipv6",
    title: "Validate IPv6 Address",
    difficulty: "2-novice",
    category: "Networking",
    description:
      "Given a string, return true if it is a valid IPv6 address. A valid IPv6 has 8 groups of 4 hex digits separated by colons. Each group can have leading zeros omitted (1-4 hex chars).",
    examples: [
      'isValidIPv6("2001:0db8:85a3:0000:0000:8a2e:0370:7334") => true',
      'isValidIPv6("2001:db8:85a3::8a2e:370:7334") => false',
    ],
    constraints: ["Do not handle :: shorthand in this challenge"],
    functionName: "isValidIPv6",
    starterCode: `function isValidIPv6(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2001:0db8:85a3:0000:0000:8a2e:0370:7334"], expected: true, label: "Full valid IPv6" },
      { input: ["fe80:0000:0000:0000:0000:0000:0000:0001"], expected: true, label: "fe80 loopback" },
      { input: ["2001:db8:85a3::8a2e:370:7334"], expected: false, label: ":: shorthand not allowed" },
      { input: ["2001:0db8:85a3:0000:0000:8a2e:0370"], expected: false, label: "Only 7 groups" },
      { input: ["2001:0db8:85a3:0000:0000:8a2e:0370:7334:abcd"], expected: false, label: "9 groups" },
      { input: ["ZZZZ:0db8:85a3:0000:0000:8a2e:0370:7334"], expected: false, label: "Invalid hex" },
    ],
  },
  {
    id: "net-parse-mac",
    title: "Parse MAC Address",
    difficulty: "2-novice",
    category: "Networking",
    description:
      "Given a MAC address string in colon-separated format (e.g. 'AA:BB:CC:DD:EE:FF'), return an array of 6 integers representing each byte. Input hex is case-insensitive.",
    examples: ['parseMac("AA:BB:CC:DD:EE:FF") => [170, 187, 204, 221, 238, 255]'],
    constraints: ["Input is always a valid colon-separated MAC"],
    functionName: "parseMac",
    starterCode: `function parseMac(mac) {\n  // Your code here\n}`,
    testCases: [
      { input: ["AA:BB:CC:DD:EE:FF"], expected: [170, 187, 204, 221, 238, 255], label: "parseMac uppercase" },
      { input: ["00:00:00:00:00:00"], expected: [0, 0, 0, 0, 0, 0], label: "All zeros" },
      { input: ["ff:ff:ff:ff:ff:ff"], expected: [255, 255, 255, 255, 255, 255], label: "Broadcast" },
      { input: ["01:23:45:67:89:ab"], expected: [1, 35, 69, 103, 137, 171], label: "Mixed" },
    ],
  },
  {
    id: "net-validate-mac",
    title: "Validate MAC Address",
    difficulty: "2-novice",
    category: "Networking",
    description:
      "Given a string, return true if it is a valid MAC address. Accept both colon-separated (AA:BB:CC:DD:EE:FF) and hyphen-separated (AA-BB-CC-DD-EE-FF) formats. Each byte must be exactly 2 hex characters.",
    examples: [
      'isValidMac("AA:BB:CC:DD:EE:FF") => true',
      'isValidMac("AA-BB-CC-DD-EE-FF") => true',
      'isValidMac("AABBCCDDEEFF") => false',
    ],
    constraints: ["Case-insensitive hex digits"],
    functionName: "isValidMac",
    starterCode: `function isValidMac(mac) {\n  // Your code here\n}`,
    testCases: [
      { input: ["AA:BB:CC:DD:EE:FF"], expected: true, label: "Colon format" },
      { input: ["AA-BB-CC-DD-EE-FF"], expected: true, label: "Hyphen format" },
      { input: ["aa:bb:cc:dd:ee:ff"], expected: true, label: "Lowercase" },
      { input: ["AABBCCDDEEFF"], expected: false, label: "No separator" },
      { input: ["GG:BB:CC:DD:EE:FF"], expected: false, label: "Invalid hex" },
      { input: ["AA:BB:CC:DD:EE"], expected: false, label: "Only 5 bytes" },
    ],
  },
  {
    id: "net-ip-class",
    title: "Classify IPv4 Address",
    difficulty: "2-novice",
    category: "Networking",
    description:
      "Given a valid IPv4 address string, return its classful network class: 'A' (0-127), 'B' (128-191), 'C' (192-223), 'D' (224-239 multicast), or 'E' (240-255 experimental).",
    examples: [
      'ipClass("10.0.0.1") => "A"',
      'ipClass("192.168.1.1") => "C"',
    ],
    constraints: ["Input is always a valid IPv4 address"],
    functionName: "ipClass",
    starterCode: `function ipClass(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["10.0.0.1"], expected: "A", label: "Class A" },
      { input: ["127.0.0.1"], expected: "A", label: "Loopback (A)" },
      { input: ["172.16.0.1"], expected: "B", label: "Class B" },
      { input: ["192.168.1.1"], expected: "C", label: "Class C" },
      { input: ["224.0.0.1"], expected: "D", label: "Multicast" },
      { input: ["240.0.0.1"], expected: "E", label: "Experimental" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 3 – BASIC: Subnetting fundamentals
  // ══════════════════════════════════════════════════════════
  {
    id: "net-cidr-to-mask",
    title: "CIDR Prefix to Subnet Mask",
    difficulty: "3-basic",
    category: "Networking",
    description:
      "Given a CIDR prefix length (0-32), return the corresponding subnet mask in dotted-decimal notation.",
    examples: ['cidrToMask(24) => "255.255.255.0"', 'cidrToMask(16) => "255.255.0.0"'],
    constraints: ["0 <= prefix <= 32"],
    functionName: "cidrToMask",
    starterCode: `function cidrToMask(prefix) {\n  // Your code here\n}`,
    testCases: [
      { input: [24], expected: "255.255.255.0", label: "cidrToMask(24)" },
      { input: [16], expected: "255.255.0.0", label: "cidrToMask(16)" },
      { input: [8], expected: "255.0.0.0", label: "cidrToMask(8)" },
      { input: [32], expected: "255.255.255.255", label: "cidrToMask(32)" },
      { input: [0], expected: "0.0.0.0", label: "cidrToMask(0)" },
      { input: [25], expected: "255.255.255.128", label: "cidrToMask(25)" },
    ],
  },
  {
    id: "net-mask-to-cidr",
    title: "Subnet Mask to CIDR Prefix",
    difficulty: "3-basic",
    category: "Networking",
    description:
      "Given a valid subnet mask in dotted-decimal notation, return the CIDR prefix length.",
    examples: ['maskToCidr("255.255.255.0") => 24'],
    constraints: ["Input is always a valid subnet mask"],
    functionName: "maskToCidr",
    starterCode: `function maskToCidr(mask) {\n  // Your code here\n}`,
    testCases: [
      { input: ["255.255.255.0"], expected: 24, label: "maskToCidr /24" },
      { input: ["255.255.0.0"], expected: 16, label: "maskToCidr /16" },
      { input: ["255.0.0.0"], expected: 8, label: "maskToCidr /8" },
      { input: ["255.255.255.255"], expected: 32, label: "maskToCidr /32" },
      { input: ["0.0.0.0"], expected: 0, label: "maskToCidr /0" },
      { input: ["255.255.255.128"], expected: 25, label: "maskToCidr /25" },
    ],
  },
  {
    id: "net-network-address",
    title: "Calculate Network Address",
    difficulty: "3-basic",
    category: "Networking",
    description:
      "Given an IPv4 address and a CIDR prefix length, return the network address (the first address in the subnet).",
    examples: ['networkAddress("192.168.1.130", 24) => "192.168.1.0"'],
    constraints: ["Input is a valid IPv4 and prefix 0-32"],
    functionName: "networkAddress",
    starterCode: `function networkAddress(ip, prefix) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.130", 24], expected: "192.168.1.0", label: "/24 network" },
      { input: ["10.1.2.3", 8], expected: "10.0.0.0", label: "/8 network" },
      { input: ["172.16.5.100", 16], expected: "172.16.0.0", label: "/16 network" },
      { input: ["192.168.1.130", 25], expected: "192.168.1.128", label: "/25 network" },
      { input: ["10.10.10.10", 32], expected: "10.10.10.10", label: "/32 host route" },
    ],
  },
  {
    id: "net-broadcast-address",
    title: "Calculate Broadcast Address",
    difficulty: "3-basic",
    category: "Networking",
    description:
      "Given an IPv4 address and a CIDR prefix length, return the broadcast address (the last address in the subnet).",
    examples: ['broadcastAddress("192.168.1.0", 24) => "192.168.1.255"'],
    constraints: ["Input is a valid IPv4 and prefix 0-32"],
    functionName: "broadcastAddress",
    starterCode: `function broadcastAddress(ip, prefix) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.0", 24], expected: "192.168.1.255", label: "/24 broadcast" },
      { input: ["10.0.0.0", 8], expected: "10.255.255.255", label: "/8 broadcast" },
      { input: ["172.16.0.0", 16], expected: "172.16.255.255", label: "/16 broadcast" },
      { input: ["192.168.1.128", 25], expected: "192.168.1.255", label: "/25 broadcast" },
      { input: ["10.10.10.10", 32], expected: "10.10.10.10", label: "/32 broadcast" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4 – EASY: Advanced subnetting
  // ══════════════════════════════════════════════════════════
  {
    id: "net-host-count",
    title: "Usable Hosts in Subnet",
    difficulty: "4-easy",
    category: "Networking",
    description:
      "Given a CIDR prefix length, return the number of usable host addresses in the subnet. For /31 return 2, for /32 return 1 (special cases).",
    examples: ["hostCount(24) => 254", "hostCount(30) => 2"],
    constraints: ["0 <= prefix <= 32"],
    functionName: "hostCount",
    starterCode: `function hostCount(prefix) {\n  // Your code here\n}`,
    testCases: [
      { input: [24], expected: 254, label: "hostCount(24)" },
      { input: [30], expected: 2, label: "hostCount(30)" },
      { input: [16], expected: 65534, label: "hostCount(16)" },
      { input: [32], expected: 1, label: "hostCount(32)" },
      { input: [31], expected: 2, label: "hostCount(31)" },
      { input: [8], expected: 16777214, label: "hostCount(8)" },
    ],
  },
  {
    id: "net-ip-in-subnet",
    title: "Check IP in Subnet",
    difficulty: "4-easy",
    category: "Networking",
    description:
      'Given an IPv4 address, a subnet in CIDR notation (e.g. "192.168.1.0/24"), return true if the IP belongs to that subnet.',
    examples: ['isInSubnet("192.168.1.50", "192.168.1.0/24") => true'],
    constraints: ["Both inputs are valid"],
    functionName: "isInSubnet",
    starterCode: `function isInSubnet(ip, cidr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.50", "192.168.1.0/24"], expected: true, label: "In /24" },
      { input: ["192.168.2.1", "192.168.1.0/24"], expected: false, label: "Not in /24" },
      { input: ["10.0.0.1", "10.0.0.0/8"], expected: true, label: "In /8" },
      { input: ["10.0.0.1", "10.0.0.0/32"], expected: false, label: "Not in /32" },
      { input: ["10.0.0.0", "10.0.0.0/32"], expected: true, label: "Exact /32 match" },
      { input: ["172.16.5.100", "172.16.0.0/12"], expected: true, label: "In /12" },
    ],
  },
  {
    id: "net-is-private-ip",
    title: "Is Private IP Address",
    difficulty: "4-easy",
    category: "Networking",
    description:
      "Given a valid IPv4 address, return true if it is in one of the private ranges: 10.0.0.0/8, 172.16.0.0/12, or 192.168.0.0/16.",
    examples: ['isPrivateIP("192.168.1.1") => true', 'isPrivateIP("8.8.8.8") => false'],
    constraints: ["Input is a valid IPv4 address"],
    functionName: "isPrivateIP",
    starterCode: `function isPrivateIP(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: true, label: "192.168.x.x" },
      { input: ["10.255.0.1"], expected: true, label: "10.x.x.x" },
      { input: ["172.16.0.1"], expected: true, label: "172.16.x.x" },
      { input: ["172.31.255.255"], expected: true, label: "172.31.x.x" },
      { input: ["172.32.0.1"], expected: false, label: "172.32 not private" },
      { input: ["8.8.8.8"], expected: false, label: "Google DNS" },
      { input: ["1.1.1.1"], expected: false, label: "Cloudflare DNS" },
    ],
  },
  {
    id: "net-subnet-split",
    title: "Split Subnet into Two",
    difficulty: "4-easy",
    category: "Networking",
    description:
      'Given a CIDR notation subnet (e.g. "192.168.1.0/24"), split it into two equal subnets. Return an array of two CIDR strings.',
    examples: ['splitSubnet("192.168.1.0/24") => ["192.168.1.0/25", "192.168.1.128/25"]'],
    constraints: ["prefix < 32"],
    functionName: "splitSubnet",
    starterCode: `function splitSubnet(cidr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.0/24"], expected: ["192.168.1.0/25", "192.168.1.128/25"], label: "Split /24" },
      { input: ["10.0.0.0/8"], expected: ["10.0.0.0/9", "10.128.0.0/9"], label: "Split /8" },
      { input: ["172.16.0.0/16"], expected: ["172.16.0.0/17", "172.16.128.0/17"], label: "Split /16" },
      { input: ["192.168.0.0/30"], expected: ["192.168.0.0/31", "192.168.0.2/31"], label: "Split /30" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 – ELEMENTARY: DNS fundamentals
  // ══════════════════════════════════════════════════════════
  {
    id: "net-parse-domain",
    title: "Parse Domain Name",
    difficulty: "5-elementary",
    category: "Networking",
    description:
      'Given a domain name string, return an object with { subdomain, domain, tld }. If there is no subdomain, return "" for subdomain. Assume simple TLDs (single part like .com, .org).',
    examples: [
      'parseDomain("www.example.com") => { subdomain: "www", domain: "example", tld: "com" }',
      'parseDomain("example.com") => { subdomain: "", domain: "example", tld: "com" }',
    ],
    constraints: ["Input is a valid domain name"],
    functionName: "parseDomain",
    starterCode: `function parseDomain(domain) {\n  // Your code here\n}`,
    testCases: [
      { input: ["www.example.com"], expected: { subdomain: "www", domain: "example", tld: "com" }, label: "With subdomain" },
      { input: ["example.com"], expected: { subdomain: "", domain: "example", tld: "com" }, label: "No subdomain" },
      { input: ["api.v2.example.org"], expected: { subdomain: "api.v2", domain: "example", tld: "org" }, label: "Multi-level subdomain" },
      { input: ["test.io"], expected: { subdomain: "", domain: "test", tld: "io" }, label: "Short domain" },
    ],
  },
  {
    id: "net-dns-lookup",
    title: "DNS Lookup Simulator",
    difficulty: "5-elementary",
    category: "Networking",
    description:
      "Given a DNS records table (object mapping domain names to IP addresses) and a domain to look up, return the IP address. If the domain has a CNAME (the value starts with a domain name that exists in the table), follow the chain. Return null if not found.",
    examples: [
      'dnsLookup({"example.com": "1.2.3.4"}, "example.com") => "1.2.3.4"',
    ],
    constraints: ["No circular CNAMEs", "Max chain depth: 10"],
    functionName: "dnsLookup",
    starterCode: `function dnsLookup(records, domain) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "example.com": "1.2.3.4" }, "example.com"], expected: "1.2.3.4", label: "Direct A record" },
      { input: [{ "www.example.com": "example.com", "example.com": "1.2.3.4" }, "www.example.com"], expected: "1.2.3.4", label: "CNAME chain" },
      { input: [{ "example.com": "1.2.3.4" }, "notfound.com"], expected: null, label: "Not found" },
      { input: [{ "a.com": "b.com", "b.com": "c.com", "c.com": "5.6.7.8" }, "a.com"], expected: "5.6.7.8", label: "Multi-hop CNAME" },
    ],
  },
  {
    id: "net-reverse-dns",
    title: "Reverse DNS (PTR) Format",
    difficulty: "5-elementary",
    category: "Networking",
    description:
      'Given an IPv4 address string, return the reverse DNS (in-addr.arpa) format. Reverse the octets and append ".in-addr.arpa".',
    examples: ['reverseDNS("192.168.1.1") => "1.1.168.192.in-addr.arpa"'],
    constraints: ["Input is a valid IPv4 address"],
    functionName: "reverseDNS",
    starterCode: `function reverseDNS(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: "1.1.168.192.in-addr.arpa", label: "Basic reverse" },
      { input: ["8.8.8.8"], expected: "8.8.8.8.in-addr.arpa", label: "Symmetric" },
      { input: ["10.0.0.1"], expected: "1.0.0.10.in-addr.arpa", label: "Class A" },
      { input: ["1.2.3.4"], expected: "4.3.2.1.in-addr.arpa", label: "Sequential" },
    ],
  },
  {
    id: "net-dns-record-type",
    title: "Classify DNS Record",
    difficulty: "5-elementary",
    category: "Networking",
    description:
      'Given a DNS record object { name, type, value }, return a human-readable description. Types: "A" => "IPv4 address", "AAAA" => "IPv6 address", "CNAME" => "canonical name alias", "MX" => "mail exchange", "TXT" => "text record", "NS" => "name server".',
    examples: [
      'describeRecord({ name: "example.com", type: "A", value: "1.2.3.4" }) => "example.com has IPv4 address 1.2.3.4"',
    ],
    constraints: ["type is one of A, AAAA, CNAME, MX, TXT, NS"],
    functionName: "describeRecord",
    starterCode: `function describeRecord(record) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "example.com", type: "A", value: "1.2.3.4" }], expected: "example.com has IPv4 address 1.2.3.4", label: "A record" },
      { input: [{ name: "example.com", type: "AAAA", value: "::1" }], expected: "example.com has IPv6 address ::1", label: "AAAA record" },
      { input: [{ name: "www.example.com", type: "CNAME", value: "example.com" }], expected: "www.example.com has canonical name alias example.com", label: "CNAME" },
      { input: [{ name: "example.com", type: "MX", value: "mail.example.com" }], expected: "example.com has mail exchange mail.example.com", label: "MX" },
      { input: [{ name: "example.com", type: "NS", value: "ns1.example.com" }], expected: "example.com has name server ns1.example.com", label: "NS" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 6 – INTERMEDIATE LOW: DNS advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "net-dns-cache",
    title: "DNS Cache with TTL",
    difficulty: "6-intermediate-low",
    category: "Networking",
    description:
      "Implement a DNS cache. Given an array of operations [{op, domain, ip?, ttl?, time}], process them in order. 'set' stores a domain->ip mapping with a TTL (seconds). 'get' at a given time returns the IP if still valid (time < set_time + ttl), or null if expired/not found. Return an array of results for each 'get' operation.",
    examples: [
      'dnsCache([{op:"set",domain:"a.com",ip:"1.1.1.1",ttl:60,time:0},{op:"get",domain:"a.com",time:30}]) => ["1.1.1.1"]',
    ],
    constraints: ["Time is always non-decreasing"],
    functionName: "dnsCache",
    starterCode: `function dnsCache(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "set", domain: "a.com", ip: "1.1.1.1", ttl: 60, time: 0 },
          { op: "get", domain: "a.com", time: 30 },
        ]],
        expected: ["1.1.1.1"],
        label: "Within TTL",
      },
      {
        input: [[
          { op: "set", domain: "a.com", ip: "1.1.1.1", ttl: 60, time: 0 },
          { op: "get", domain: "a.com", time: 61 },
        ]],
        expected: [null],
        label: "Expired",
      },
      {
        input: [[
          { op: "set", domain: "a.com", ip: "1.1.1.1", ttl: 60, time: 0 },
          { op: "set", domain: "a.com", ip: "2.2.2.2", ttl: 30, time: 10 },
          { op: "get", domain: "a.com", time: 20 },
        ]],
        expected: ["2.2.2.2"],
        label: "Overwritten entry",
      },
      {
        input: [[
          { op: "get", domain: "b.com", time: 0 },
        ]],
        expected: [null],
        label: "Not found",
      },
    ],
  },
  {
    id: "net-domain-hierarchy",
    title: "Domain Hierarchy Level",
    difficulty: "6-intermediate-low",
    category: "Networking",
    description:
      "Given a fully qualified domain name (FQDN), return the hierarchy level. The root (.) is level 0. Each label adds a level. 'com' is level 1, 'example.com' is level 2, 'www.example.com' is level 3.",
    examples: ['domainLevel("www.example.com") => 3', 'domainLevel("com") => 1'],
    constraints: ["Input does not include trailing dot"],
    functionName: "domainLevel",
    starterCode: `function domainLevel(fqdn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["www.example.com"], expected: 3, label: "3 labels" },
      { input: ["com"], expected: 1, label: "TLD only" },
      { input: ["example.com"], expected: 2, label: "2 labels" },
      { input: ["a.b.c.d.example.com"], expected: 6, label: "6 labels" },
    ],
  },
  {
    id: "net-wildcard-dns-match",
    title: "Wildcard DNS Matching",
    difficulty: "6-intermediate-low",
    category: "Networking",
    description:
      'Given a list of DNS wildcard rules (e.g. ["*.example.com", "specific.example.com"]) and a query domain, return the matching rule. Exact matches take priority over wildcard matches. A wildcard *.example.com matches any single subdomain of example.com. Return null if no match.',
    examples: ['matchDNS(["*.example.com"], "www.example.com") => "*.example.com"'],
    constraints: ["Wildcards only at the leftmost position"],
    functionName: "matchDNS",
    starterCode: `function matchDNS(rules, domain) {\n  // Your code here\n}`,
    testCases: [
      { input: [["*.example.com"], "www.example.com"], expected: "*.example.com", label: "Wildcard match" },
      { input: [["*.example.com", "www.example.com"], "www.example.com"], expected: "www.example.com", label: "Exact over wildcard" },
      { input: [["*.example.com"], "example.com"], expected: null, label: "No match for base" },
      { input: [["*.example.com"], "a.b.example.com"], expected: null, label: "Multi-level no match" },
    ],
  },
  {
    id: "net-url-parser",
    title: "Parse URL Components",
    difficulty: "6-intermediate-low",
    category: "Networking",
    description:
      'Given a URL string, parse and return an object with { protocol, host, port, path, query, fragment }. Default port to 80 for http and 443 for https if not specified. If a component is missing, use "" for strings and the default for port.',
    examples: [
      'parseURL("https://example.com:8080/path?key=val#frag")',
    ],
    constraints: ["Protocol is http or https"],
    functionName: "parseURL",
    starterCode: `function parseURL(url) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["https://example.com:8080/path?key=val#frag"],
        expected: { protocol: "https", host: "example.com", port: 8080, path: "/path", query: "key=val", fragment: "frag" },
        label: "Full URL",
      },
      {
        input: ["http://example.com"],
        expected: { protocol: "http", host: "example.com", port: 80, path: "", query: "", fragment: "" },
        label: "Minimal HTTP",
      },
      {
        input: ["https://example.com/api/v1"],
        expected: { protocol: "https", host: "example.com", port: 443, path: "/api/v1", query: "", fragment: "" },
        label: "HTTPS default port",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 7 – INTERMEDIATE: HTTP basics
  // ══════════════════════════════════════════════════════════
  {
    id: "net-http-status-class",
    title: "HTTP Status Code Classification",
    difficulty: "7-intermediate",
    category: "Networking",
    description:
      'Given an HTTP status code number, return its class: "Informational" (1xx), "Success" (2xx), "Redirection" (3xx), "Client Error" (4xx), "Server Error" (5xx). Return "Unknown" for anything else.',
    examples: ['statusClass(200) => "Success"', 'statusClass(404) => "Client Error"'],
    constraints: ["100 <= code <= 599 for valid codes"],
    functionName: "statusClass",
    starterCode: `function statusClass(code) {\n  // Your code here\n}`,
    testCases: [
      { input: [100], expected: "Informational", label: "100 Continue" },
      { input: [200], expected: "Success", label: "200 OK" },
      { input: [301], expected: "Redirection", label: "301 Moved" },
      { input: [404], expected: "Client Error", label: "404 Not Found" },
      { input: [500], expected: "Server Error", label: "500 Internal" },
      { input: [600], expected: "Unknown", label: "Invalid code" },
    ],
  },
  {
    id: "net-parse-http-request",
    title: "Parse HTTP Request Line",
    difficulty: "7-intermediate",
    category: "Networking",
    description:
      'Given an HTTP request line string (e.g. "GET /path HTTP/1.1"), parse it into an object { method, path, version }.',
    examples: [
      'parseRequestLine("GET /index.html HTTP/1.1") => { method: "GET", path: "/index.html", version: "HTTP/1.1" }',
    ],
    constraints: ["Input is a well-formed request line"],
    functionName: "parseRequestLine",
    starterCode: `function parseRequestLine(line) {\n  // Your code here\n}`,
    testCases: [
      { input: ["GET /index.html HTTP/1.1"], expected: { method: "GET", path: "/index.html", version: "HTTP/1.1" }, label: "GET request" },
      { input: ["POST /api/data HTTP/1.1"], expected: { method: "POST", path: "/api/data", version: "HTTP/1.1" }, label: "POST request" },
      { input: ["DELETE /users/123 HTTP/2"], expected: { method: "DELETE", path: "/users/123", version: "HTTP/2" }, label: "DELETE HTTP/2" },
      { input: ["PUT /update HTTP/1.0"], expected: { method: "PUT", path: "/update", version: "HTTP/1.0" }, label: "PUT HTTP/1.0" },
    ],
  },
  {
    id: "net-parse-headers",
    title: "Parse HTTP Headers",
    difficulty: "7-intermediate",
    category: "Networking",
    description:
      'Given an array of HTTP header strings (e.g. ["Content-Type: application/json", "Host: example.com"]), parse them into an object mapping header names (lowercased) to their values (trimmed).',
    examples: [
      'parseHeaders(["Content-Type: application/json"]) => { "content-type": "application/json" }',
    ],
    constraints: ["Header names are case-insensitive"],
    functionName: "parseHeaders",
    starterCode: `function parseHeaders(headerLines) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["Content-Type: application/json", "Host: example.com"]],
        expected: { "content-type": "application/json", "host": "example.com" },
        label: "Two headers",
      },
      {
        input: [["Accept: text/html, application/json"]],
        expected: { "accept": "text/html, application/json" },
        label: "Comma in value",
      },
      {
        input: [["X-Custom-Header:   spaced  "]],
        expected: { "x-custom-header": "spaced" },
        label: "Trimmed value",
      },
    ],
  },
  {
    id: "net-content-negotiation",
    title: "Content Negotiation",
    difficulty: "7-intermediate",
    category: "Networking",
    description:
      'Given an Accept header value string (e.g. "text/html, application/json;q=0.9, */*;q=0.1") and an array of available content types, return the best matching type. Higher q values win (default q=1.0). Return null if no match (ignore */* for simplicity).',
    examples: [
      'negotiate("text/html, application/json;q=0.9", ["application/json", "text/html"]) => "text/html"',
    ],
    constraints: ["q values between 0 and 1"],
    functionName: "negotiate",
    starterCode: `function negotiate(accept, available) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["text/html, application/json;q=0.9", ["application/json", "text/html"]],
        expected: "text/html",
        label: "Higher q wins",
      },
      {
        input: ["application/json", ["application/json", "text/html"]],
        expected: "application/json",
        label: "Single match",
      },
      {
        input: ["text/xml;q=0.5, text/plain;q=0.8", ["text/xml", "text/plain"]],
        expected: "text/plain",
        label: "Explicit q values",
      },
      {
        input: ["text/xml", ["application/json"]],
        expected: null,
        label: "No match",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8 – INTERMEDIATE HIGH: HTTP advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "net-build-http-response",
    title: "Build HTTP Response",
    difficulty: "8-intermediate-high",
    category: "Networking",
    description:
      'Given a status code, headers object, and body string, build a valid HTTP/1.1 response string. Format: "HTTP/1.1 {code} {reason}\\r\\n{headers}\\r\\n\\r\\n{body}". Use standard reason phrases: 200="OK", 301="Moved Permanently", 404="Not Found", 500="Internal Server Error".',
    examples: ['buildResponse(200, {"Content-Type":"text/html"}, "<h1>Hi</h1>")'],
    constraints: ["code is one of 200, 301, 404, 500"],
    functionName: "buildResponse",
    starterCode: `function buildResponse(code, headers, body) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [200, { "Content-Type": "text/html" }, "<h1>Hi</h1>"],
        expected: "HTTP/1.1 200 OK\r\nContent-Type: text/html\r\n\r\n<h1>Hi</h1>",
        label: "200 OK",
      },
      {
        input: [404, { "Content-Type": "text/plain" }, "Not Found"],
        expected: "HTTP/1.1 404 Not Found\r\nContent-Type: text/plain\r\n\r\nNot Found",
        label: "404 Not Found",
      },
      {
        input: [500, {}, "Error"],
        expected: "HTTP/1.1 500 Internal Server Error\r\n\r\nError",
        label: "500 no headers",
      },
    ],
  },
  {
    id: "net-query-string-parse",
    title: "Parse Query String",
    difficulty: "8-intermediate-high",
    category: "Networking",
    description:
      'Given a query string (without the leading "?"), parse it into an object. Handle URL-decoded values with decodeURIComponent. If a key appears multiple times, store values as an array.',
    examples: ['parseQuery("a=1&b=hello%20world") => { a: "1", b: "hello world" }'],
    constraints: ["Input may be empty string"],
    functionName: "parseQuery",
    starterCode: `function parseQuery(qs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a=1&b=2"], expected: { a: "1", b: "2" }, label: "Simple pairs" },
      { input: ["name=hello%20world"], expected: { name: "hello world" }, label: "URL encoded" },
      { input: ["a=1&a=2&a=3"], expected: { a: ["1", "2", "3"] }, label: "Duplicate keys" },
      { input: [""], expected: {}, label: "Empty string" },
    ],
  },
  {
    id: "net-cookie-parse",
    title: "Parse Cookie Header",
    difficulty: "8-intermediate-high",
    category: "Networking",
    description:
      'Given a Cookie header string (e.g. "name=value; session=abc123"), parse it into an object mapping cookie names to values.',
    examples: ['parseCookies("name=value; session=abc123") => { name: "value", session: "abc123" }'],
    constraints: ["Values do not contain semicolons"],
    functionName: "parseCookies",
    starterCode: `function parseCookies(cookieStr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["name=value; session=abc123"], expected: { name: "value", session: "abc123" }, label: "Two cookies" },
      { input: ["a=1"], expected: { a: "1" }, label: "Single cookie" },
      { input: ["theme=dark; lang=en; user=john"], expected: { theme: "dark", lang: "en", user: "john" }, label: "Three cookies" },
    ],
  },
  {
    id: "net-cache-control",
    title: "Parse Cache-Control Header",
    difficulty: "8-intermediate-high",
    category: "Networking",
    description:
      'Given a Cache-Control header value string, parse it into an object. Directives without values are set to true. Directives with values (like max-age=3600) store the numeric value.',
    examples: [
      'parseCacheControl("no-cache, max-age=3600") => { "no-cache": true, "max-age": 3600 }',
    ],
    constraints: ["Standard directives only"],
    functionName: "parseCacheControl",
    starterCode: `function parseCacheControl(header) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["no-cache, max-age=3600"],
        expected: { "no-cache": true, "max-age": 3600 },
        label: "Mixed directives",
      },
      {
        input: ["public, max-age=86400, must-revalidate"],
        expected: { "public": true, "max-age": 86400, "must-revalidate": true },
        label: "Multiple directives",
      },
      {
        input: ["no-store"],
        expected: { "no-store": true },
        label: "Single directive",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9 – ADVANCED LOW: TCP fundamentals
  // ══════════════════════════════════════════════════════════
  {
    id: "net-tcp-handshake",
    title: "TCP Three-Way Handshake",
    difficulty: "9-advanced-low",
    category: "Networking",
    description:
      'Simulate a TCP three-way handshake. Given initial sequence numbers for client (clientISN) and server (serverISN), return an array of 3 objects representing the SYN, SYN-ACK, and ACK packets: [{from, to, flags, seq, ack}, ...].',
    examples: ["tcpHandshake(1000, 5000)"],
    constraints: ["ACK number = received SEQ + 1"],
    functionName: "tcpHandshake",
    starterCode: `function tcpHandshake(clientISN, serverISN) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [1000, 5000],
        expected: [
          { from: "client", to: "server", flags: "SYN", seq: 1000, ack: 0 },
          { from: "server", to: "client", flags: "SYN-ACK", seq: 5000, ack: 1001 },
          { from: "client", to: "server", flags: "ACK", seq: 1001, ack: 5001 },
        ],
        label: "Standard handshake",
      },
      {
        input: [0, 0],
        expected: [
          { from: "client", to: "server", flags: "SYN", seq: 0, ack: 0 },
          { from: "server", to: "client", flags: "SYN-ACK", seq: 0, ack: 1 },
          { from: "client", to: "server", flags: "ACK", seq: 1, ack: 1 },
        ],
        label: "Zero ISN",
      },
    ],
  },
  {
    id: "net-packet-reorder",
    title: "Reorder TCP Packets",
    difficulty: "9-advanced-low",
    category: "Networking",
    description:
      "Given an array of TCP packet objects [{seq, data}] that have arrived out of order, return an array of data strings in the correct sequence order (sorted by seq ascending).",
    examples: [
      'reorderPackets([{seq:3,data:"c"},{seq:1,data:"a"},{seq:2,data:"b"}]) => ["a","b","c"]',
    ],
    constraints: ["No duplicate sequence numbers", "All packets present"],
    functionName: "reorderPackets",
    starterCode: `function reorderPackets(packets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ seq: 3, data: "c" }, { seq: 1, data: "a" }, { seq: 2, data: "b" }]],
        expected: ["a", "b", "c"],
        label: "3 packets",
      },
      {
        input: [[{ seq: 100, data: "last" }, { seq: 1, data: "first" }, { seq: 50, data: "mid" }]],
        expected: ["first", "mid", "last"],
        label: "Wide gaps",
      },
      {
        input: [[{ seq: 1, data: "only" }]],
        expected: ["only"],
        label: "Single packet",
      },
    ],
  },
  {
    id: "net-tcp-window",
    title: "TCP Sliding Window",
    difficulty: "9-advanced-low",
    category: "Networking",
    description:
      "Given an array of data items and a window size, simulate a sliding window sender. Return an array of 'windows' (arrays), where each window represents the items that can be sent at each step. After each window, the first item is acknowledged and the window slides forward by one.",
    examples: ["slidingWindow([1,2,3,4,5], 3) => [[1,2,3],[2,3,4],[3,4,5],[4,5],[5]]"],
    constraints: ["windowSize >= 1", "data.length >= 1"],
    functionName: "slidingWindow",
    starterCode: `function slidingWindow(data, windowSize) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5], 3],
        expected: [[1, 2, 3], [2, 3, 4], [3, 4, 5], [4, 5], [5]],
        label: "Window of 3",
      },
      {
        input: [[1, 2, 3], 1],
        expected: [[1], [2], [3]],
        label: "Window of 1",
      },
      {
        input: [[1, 2], 5],
        expected: [[1, 2], [2]],
        label: "Window larger than data",
      },
    ],
  },
  {
    id: "net-tcp-flow-control",
    title: "TCP Flow Control",
    difficulty: "9-advanced-low",
    category: "Networking",
    description:
      "Simulate TCP flow control. Given a receiver buffer size and an array of incoming packet sizes, process packets sequentially. For each packet, if it fits in the remaining buffer, accept it (add to buffer used). If not, drop it. Return an object { accepted: number, dropped: number } with counts.",
    examples: ["flowControl(10, [3, 4, 5, 2]) => { accepted: 2, dropped: 2 }"],
    constraints: ["All values positive"],
    functionName: "flowControl",
    starterCode: `function flowControl(bufferSize, packets) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, [3, 4, 5, 2]], expected: { accepted: 2, dropped: 2 }, label: "Some dropped" },
      { input: [100, [10, 20, 30]], expected: { accepted: 3, dropped: 0 }, label: "All fit" },
      { input: [1, [2, 3, 4]], expected: { accepted: 0, dropped: 3 }, label: "None fit" },
      { input: [5, [1, 1, 1, 1, 1, 1]], expected: { accepted: 5, dropped: 1 }, label: "Exact fill" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 10 – ADVANCED: TCP advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "net-tcp-retransmission",
    title: "TCP Retransmission Detection",
    difficulty: "10-advanced",
    category: "Networking",
    description:
      "Given an array of sent packets [{seq, time}] and an array of ACK packets [{ack, time}], identify sequence numbers that need retransmission. A packet needs retransmission if no ACK with ack > seq is received within the timeout period. Return sorted array of sequence numbers needing retransmission.",
    examples: ["detectRetransmissions([{seq:1,time:0},{seq:2,time:1}], [{ack:2,time:5}], 10)"],
    constraints: ["timeout > 0"],
    functionName: "detectRetransmissions",
    starterCode: `function detectRetransmissions(sent, acks, timeout) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ seq: 1, time: 0 }, { seq: 2, time: 1 }, { seq: 3, time: 2 }],
          [{ ack: 2, time: 5 }, { ack: 3, time: 6 }],
          10,
        ],
        expected: [3],
        label: "One unacked",
      },
      {
        input: [
          [{ seq: 1, time: 0 }, { seq: 2, time: 1 }],
          [{ ack: 3, time: 5 }],
          10,
        ],
        expected: [],
        label: "All acknowledged",
      },
      {
        input: [
          [{ seq: 1, time: 0 }, { seq: 2, time: 1 }],
          [],
          10,
        ],
        expected: [1, 2],
        label: "No acks",
      },
    ],
  },
  {
    id: "net-checksum-verify",
    title: "Verify Internet Checksum",
    difficulty: "10-advanced",
    category: "Networking",
    description:
      "Implement the Internet checksum algorithm (RFC 1071). Given an array of 16-bit unsigned integers (representing a header), compute the checksum. Sum all values, fold carries from bits above 16, then take the one's complement (XOR with 0xFFFF). Return the checksum as a number.",
    examples: ["internetChecksum([0x4500, 0x0073, 0x0000]) => ..."],
    constraints: ["Array is non-empty", "Values are 0-65535"],
    functionName: "internetChecksum",
    starterCode: `function internetChecksum(words) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0x0001, 0xF203, 0xF4F5, 0xF6F7]], expected: 0x220D, label: "RFC example" },
      { input: [[0xFFFF]], expected: 0x0000, label: "All ones" },
      { input: [[0x0000, 0x0000]], expected: 0xFFFF, label: "All zeros" },
      { input: [[0x4500, 0x0073, 0x0000, 0x4000, 0x4011, 0x0000, 0xC0A8, 0x0001, 0xC0A8, 0x00C7]], expected: 0xB861, label: "IP header" },
    ],
  },
  {
    id: "net-segment-reassembly",
    title: "TCP Segment Reassembly",
    difficulty: "10-advanced",
    category: "Networking",
    description:
      "Given an array of TCP segments [{seq, len, data}] that may overlap, reassemble the complete data stream. Segments are defined by their starting sequence number and length. Handle overlapping segments by using data from the segment with the lowest sequence number for overlapping regions. Return the reassembled string.",
    examples: ['reassemble([{seq:0,len:3,data:"abc"},{seq:2,len:3,data:"CDE"}]) => "abCDE"'],
    constraints: ["Segments cover a contiguous range starting at seq 0"],
    functionName: "reassemble",
    starterCode: `function reassemble(segments) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ seq: 0, len: 3, data: "abc" }, { seq: 3, len: 3, data: "def" }]],
        expected: "abcdef",
        label: "No overlap",
      },
      {
        input: [[{ seq: 0, len: 3, data: "abc" }, { seq: 2, len: 3, data: "CDE" }]],
        expected: "abCDE",
        label: "Overlap by 1",
      },
      {
        input: [[{ seq: 3, len: 2, data: "de" }, { seq: 0, len: 3, data: "abc" }]],
        expected: "abcde",
        label: "Out of order",
      },
    ],
  },
  {
    id: "net-congestion-window",
    title: "TCP Congestion Window Growth",
    difficulty: "10-advanced",
    category: "Networking",
    description:
      "Simulate TCP congestion window (cwnd) growth using slow start and congestion avoidance. Given an initial cwnd of 1, a slow start threshold (ssthresh), and a number of successful round-trip times (RTTs), return the cwnd after each RTT. In slow start (cwnd < ssthresh): cwnd doubles. In congestion avoidance (cwnd >= ssthresh): cwnd increases by 1.",
    examples: ["cwndGrowth(4, 5) => [1, 2, 4, 5, 6]"],
    constraints: ["ssthresh >= 1", "rttCount >= 1"],
    functionName: "cwndGrowth",
    starterCode: `function cwndGrowth(ssthresh, rttCount) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 5], expected: [1, 2, 4, 5, 6], label: "Transition at 4" },
      { input: [1, 4], expected: [1, 2, 3, 4], label: "Immediate avoidance" },
      { input: [100, 5], expected: [1, 2, 4, 8, 16], label: "All slow start" },
      { input: [8, 6], expected: [1, 2, 4, 8, 9, 10], label: "Transition at 8" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 11 – ADVANCED HIGH: UDP & NAT
  // ══════════════════════════════════════════════════════════
  {
    id: "net-udp-datagram",
    title: "Build UDP Datagram Header",
    difficulty: "11-advanced-high",
    category: "Networking",
    description:
      "Given source port, destination port, and payload length, build a UDP header object. The UDP header length is always payload length + 8 (header size). The checksum should be 0 (simplified). Return { srcPort, dstPort, length, checksum }.",
    examples: ["udpHeader(12345, 80, 100) => { srcPort: 12345, dstPort: 80, length: 108, checksum: 0 }"],
    constraints: ["Ports: 0-65535", "Payload length >= 0"],
    functionName: "udpHeader",
    starterCode: `function udpHeader(srcPort, dstPort, payloadLen) {\n  // Your code here\n}`,
    testCases: [
      { input: [12345, 80, 100], expected: { srcPort: 12345, dstPort: 80, length: 108, checksum: 0 }, label: "HTTP payload" },
      { input: [53, 53, 0], expected: { srcPort: 53, dstPort: 53, length: 8, checksum: 0 }, label: "Empty DNS" },
      { input: [0, 65535, 512], expected: { srcPort: 0, dstPort: 65535, length: 520, checksum: 0 }, label: "Edge ports" },
    ],
  },
  {
    id: "net-nat-translate",
    title: "NAT Translation Table",
    difficulty: "11-advanced-high",
    category: "Networking",
    description:
      'Simulate Network Address Translation. Given a NAT table (array of {internalIP, internalPort, externalPort}) and a public IP, translate packets. Each packet has {srcIP, srcPort, dstIP, dstPort, direction}. For "outbound": replace srcIP/srcPort with publicIP/externalPort. For "inbound": replace dstIP/dstPort with internalIP/internalPort (look up by externalPort). Return the translated packets array.',
    examples: ["natTranslate(natTable, publicIP, packets)"],
    constraints: ["All outbound packets have a matching NAT entry"],
    functionName: "natTranslate",
    starterCode: `function natTranslate(natTable, publicIP, packets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ internalIP: "192.168.1.10", internalPort: 3000, externalPort: 40000 }],
          "203.0.113.1",
          [{ srcIP: "192.168.1.10", srcPort: 3000, dstIP: "8.8.8.8", dstPort: 80, direction: "outbound" }],
        ],
        expected: [{ srcIP: "203.0.113.1", srcPort: 40000, dstIP: "8.8.8.8", dstPort: 80, direction: "outbound" }],
        label: "Outbound NAT",
      },
      {
        input: [
          [{ internalIP: "192.168.1.10", internalPort: 3000, externalPort: 40000 }],
          "203.0.113.1",
          [{ srcIP: "8.8.8.8", srcPort: 80, dstIP: "203.0.113.1", dstPort: 40000, direction: "inbound" }],
        ],
        expected: [{ srcIP: "8.8.8.8", srcPort: 80, dstIP: "192.168.1.10", dstPort: 3000, direction: "inbound" }],
        label: "Inbound NAT",
      },
    ],
  },
  {
    id: "net-port-forwarding",
    title: "Port Forwarding Rules",
    difficulty: "11-advanced-high",
    category: "Networking",
    description:
      'Given a list of port forwarding rules [{externalPort, internalIP, internalPort, protocol}] and an incoming connection {port, protocol}, return the destination {ip, port} or null if no matching rule. Protocol can be "tcp" or "udp".',
    examples: ['portForward([{externalPort:80,internalIP:"192.168.1.10",internalPort:8080,protocol:"tcp"}], {port:80,protocol:"tcp"})'],
    constraints: ["Rules are unique per externalPort+protocol combination"],
    functionName: "portForward",
    starterCode: `function portForward(rules, connection) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ externalPort: 80, internalIP: "192.168.1.10", internalPort: 8080, protocol: "tcp" }],
          { port: 80, protocol: "tcp" },
        ],
        expected: { ip: "192.168.1.10", port: 8080 },
        label: "HTTP forward",
      },
      {
        input: [
          [{ externalPort: 80, internalIP: "192.168.1.10", internalPort: 8080, protocol: "tcp" }],
          { port: 80, protocol: "udp" },
        ],
        expected: null,
        label: "Protocol mismatch",
      },
      {
        input: [
          [
            { externalPort: 80, internalIP: "192.168.1.10", internalPort: 8080, protocol: "tcp" },
            { externalPort: 443, internalIP: "192.168.1.10", internalPort: 8443, protocol: "tcp" },
          ],
          { port: 443, protocol: "tcp" },
        ],
        expected: { ip: "192.168.1.10", port: 8443 },
        label: "HTTPS forward",
      },
    ],
  },
  {
    id: "net-udp-checksum",
    title: "UDP Checksum Calculation",
    difficulty: "11-advanced-high",
    category: "Networking",
    description:
      "Calculate a simplified UDP checksum. Given an array of bytes (numbers 0-255), sum all bytes, take modulo 256, then return 255 minus the result (one's complement in 8-bit). This simulates a basic checksum algorithm.",
    examples: ["udpChecksum([0x45, 0x00, 0x00, 0x73])"],
    constraints: ["Array length >= 1"],
    functionName: "udpChecksum",
    starterCode: `function udpChecksum(bytes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 0, 0]], expected: 255, label: "All zeros" },
      { input: [[255]], expected: 0, label: "Single 255" },
      { input: [[1, 2, 3, 4]], expected: 245, label: "Sum 10" },
      { input: [[128, 128]], expected: 255, label: "Sum 256 mod 256 = 0" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12 – EXPERT LOW: Advanced NAT & protocols
  // ══════════════════════════════════════════════════════════
  {
    id: "net-arp-table",
    title: "ARP Table Lookup",
    difficulty: "12-expert-low",
    category: "Networking",
    description:
      'Simulate an ARP table. Given an ARP table (array of {ip, mac, ttl, timestamp}), a current time, and an IP to look up, return the MAC address if the entry exists and is not expired (timestamp + ttl > currentTime). Return "ARP_REQUEST" if not found or expired.',
    examples: ['arpLookup([{ip:"192.168.1.1",mac:"AA:BB:CC:DD:EE:FF",ttl:300,timestamp:0}], 100, "192.168.1.1")'],
    constraints: ["Time is in seconds"],
    functionName: "arpLookup",
    starterCode: `function arpLookup(table, currentTime, ip) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ ip: "192.168.1.1", mac: "AA:BB:CC:DD:EE:FF", ttl: 300, timestamp: 0 }],
          100,
          "192.168.1.1",
        ],
        expected: "AA:BB:CC:DD:EE:FF",
        label: "Found and valid",
      },
      {
        input: [
          [{ ip: "192.168.1.1", mac: "AA:BB:CC:DD:EE:FF", ttl: 300, timestamp: 0 }],
          400,
          "192.168.1.1",
        ],
        expected: "ARP_REQUEST",
        label: "Expired",
      },
      {
        input: [[], 0, "10.0.0.1"],
        expected: "ARP_REQUEST",
        label: "Empty table",
      },
    ],
  },
  {
    id: "net-vlan-tagging",
    title: "VLAN Tag Processing",
    difficulty: "12-expert-low",
    category: "Networking",
    description:
      'Given an Ethernet frame object { srcMac, dstMac, vlanId?, payload } and a switch port configuration { mode, vlanId?, allowedVlans? }, determine if the frame should be forwarded. For "access" ports: accept untagged frames and add the port vlanId; reject frames with different vlanId. For "trunk" ports: accept frames whose vlanId is in allowedVlans. Return { forward: boolean, frame: modifiedFrame } where modifiedFrame has the appropriate vlanId set (or removed for access port egress).',
    examples: ["processVlan(frame, portConfig)"],
    constraints: ["vlanId is 1-4094"],
    functionName: "processVlan",
    starterCode: `function processVlan(frame, portConfig) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", payload: "data" },
          { mode: "access", vlanId: 10 },
        ],
        expected: {
          forward: true,
          frame: { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", vlanId: 10, payload: "data" },
        },
        label: "Access port tags untagged",
      },
      {
        input: [
          { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", vlanId: 20, payload: "data" },
          { mode: "access", vlanId: 10 },
        ],
        expected: {
          forward: false,
          frame: { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", vlanId: 20, payload: "data" },
        },
        label: "Access port rejects wrong VLAN",
      },
      {
        input: [
          { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", vlanId: 10, payload: "data" },
          { mode: "trunk", allowedVlans: [10, 20, 30] },
        ],
        expected: {
          forward: true,
          frame: { srcMac: "AA:BB:CC:DD:EE:01", dstMac: "AA:BB:CC:DD:EE:02", vlanId: 10, payload: "data" },
        },
        label: "Trunk allows VLAN 10",
      },
    ],
  },
  {
    id: "net-icmp-ping",
    title: "ICMP Ping Statistics",
    difficulty: "12-expert-low",
    category: "Networking",
    description:
      "Given an array of ping response times in milliseconds (use -1 for timeout/lost packets), calculate ping statistics. Return { sent, received, lost, lossPercent, min, max, avg }. avg is rounded to 2 decimal places. If all packets lost, min/max/avg should be 0.",
    examples: ["pingStats([10, 20, -1, 15]) => { sent: 4, received: 3, lost: 1, ... }"],
    constraints: ["Array length >= 1"],
    functionName: "pingStats",
    starterCode: `function pingStats(times) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[10, 20, 30, 40]],
        expected: { sent: 4, received: 4, lost: 0, lossPercent: 0, min: 10, max: 40, avg: 25 },
        label: "No loss",
      },
      {
        input: [[10, -1, 30, -1]],
        expected: { sent: 4, received: 2, lost: 2, lossPercent: 50, min: 10, max: 30, avg: 20 },
        label: "50% loss",
      },
      {
        input: [[-1, -1, -1]],
        expected: { sent: 3, received: 0, lost: 3, lossPercent: 100, min: 0, max: 0, avg: 0 },
        label: "Total loss",
      },
    ],
  },
  {
    id: "net-traceroute",
    title: "Traceroute Path Analysis",
    difficulty: "12-expert-low",
    category: "Networking",
    description:
      'Given traceroute results as an array of hops [{hop, ip, times}] where times is an array of 3 RTT values in ms (-1 for timeout), find the hop with the highest average latency (ignoring -1s). Return { hop, ip, avgLatency } with avgLatency rounded to 2 decimal places. If a hop has all timeouts, skip it.',
    examples: ['slowestHop([{hop:1,ip:"10.0.0.1",times:[1,2,3]},{hop:2,ip:"10.0.0.2",times:[10,20,30]}])'],
    constraints: ["At least one hop with valid times"],
    functionName: "slowestHop",
    starterCode: `function slowestHop(hops) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { hop: 1, ip: "10.0.0.1", times: [1, 2, 3] },
          { hop: 2, ip: "10.0.0.2", times: [10, 20, 30] },
        ]],
        expected: { hop: 2, ip: "10.0.0.2", avgLatency: 20 },
        label: "Hop 2 slowest",
      },
      {
        input: [[
          { hop: 1, ip: "10.0.0.1", times: [100, 200, 300] },
          { hop: 2, ip: "10.0.0.2", times: [-1, -1, -1] },
          { hop: 3, ip: "10.0.0.3", times: [5, 5, 5] },
        ]],
        expected: { hop: 1, ip: "10.0.0.1", avgLatency: 200 },
        label: "Skip all-timeout hop",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13 – EXPERT: Routing fundamentals
  // ══════════════════════════════════════════════════════════
  {
    id: "net-longest-prefix-match",
    title: "Longest Prefix Match",
    difficulty: "13-expert",
    category: "Networking",
    description:
      'Given a routing table as an array of { network (CIDR), nextHop } and a destination IP, find the best route using longest prefix match. Return the nextHop string or "drop" if no match.',
    examples: ['longestPrefixMatch([{network:"192.168.1.0/24",nextHop:"gw1"}], "192.168.1.50")'],
    constraints: ["Routing table may have overlapping prefixes"],
    functionName: "longestPrefixMatch",
    starterCode: `function longestPrefixMatch(routes, destIP) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { network: "0.0.0.0/0", nextHop: "default-gw" },
            { network: "192.168.1.0/24", nextHop: "gw1" },
            { network: "192.168.1.128/25", nextHop: "gw2" },
          ],
          "192.168.1.200",
        ],
        expected: "gw2",
        label: "Most specific /25",
      },
      {
        input: [
          [
            { network: "0.0.0.0/0", nextHop: "default-gw" },
            { network: "10.0.0.0/8", nextHop: "gw1" },
          ],
          "10.1.2.3",
        ],
        expected: "gw1",
        label: "/8 match over default",
      },
      {
        input: [
          [{ network: "192.168.0.0/16", nextHop: "gw1" }],
          "10.0.0.1",
        ],
        expected: "drop",
        label: "No match",
      },
    ],
  },
  {
    id: "net-routing-table",
    title: "Build Routing Table",
    difficulty: "13-expert",
    category: "Networking",
    description:
      "Given a list of directly connected networks [{network, interface}] and static routes [{network, nextHop, metric}], build a combined routing table sorted by prefix length (longest first), then by metric (lowest first). Return the sorted array of {network, nextHop_or_interface, metric}.",
    examples: ["buildRoutingTable(connected, staticRoutes)"],
    constraints: ["No duplicate networks"],
    functionName: "buildRoutingTable",
    starterCode: `function buildRoutingTable(connected, staticRoutes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ network: "192.168.1.0/24", iface: "eth0" }],
          [{ network: "10.0.0.0/8", nextHop: "192.168.1.1", metric: 10 }],
        ],
        expected: [
          { network: "192.168.1.0/24", via: "eth0", metric: 0 },
          { network: "10.0.0.0/8", via: "192.168.1.1", metric: 10 },
        ],
        label: "Connected + static",
      },
      {
        input: [
          [],
          [
            { network: "10.0.0.0/8", nextHop: "gw1", metric: 20 },
            { network: "10.0.0.0/8", nextHop: "gw2", metric: 10 },
          ],
        ],
        expected: [
          { network: "10.0.0.0/8", via: "gw2", metric: 10 },
        ],
        label: "Lower metric wins",
      },
    ],
  },
  {
    id: "net-ospf-cost",
    title: "OSPF Path Cost Calculation",
    difficulty: "13-expert",
    category: "Networking",
    description:
      "Given a network graph as an adjacency list {node: [{neighbor, bandwidth}]} where bandwidth is in Mbps, calculate the OSPF cost to reach a destination from a source. OSPF cost for a link = floor(100000 / bandwidth_kbps) where bandwidth_kbps = bandwidth * 1000. Use Dijkstra's algorithm. Return the total cost or -1 if unreachable.",
    examples: ['ospfCost({A:[{neighbor:"B",bandwidth:100}],B:[]}, "A", "B")'],
    constraints: ["Bandwidth > 0"],
    functionName: "ospfCost",
    starterCode: `function ospfCost(graph, source, dest) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { A: [{ neighbor: "B", bandwidth: 100 }], B: [] },
          "A", "B",
        ],
        expected: 1,
        label: "100Mbps = cost 1",
      },
      {
        input: [
          { A: [{ neighbor: "B", bandwidth: 10 }], B: [{ neighbor: "C", bandwidth: 100 }], C: [] },
          "A", "C",
        ],
        expected: 11,
        label: "Two hops",
      },
      {
        input: [
          { A: [], B: [] },
          "A", "B",
        ],
        expected: -1,
        label: "Unreachable",
      },
    ],
  },
  {
    id: "net-bgp-path-selection",
    title: "BGP Path Selection",
    difficulty: "13-expert",
    category: "Networking",
    description:
      "Given an array of BGP routes [{prefix, asPath, localPref, med, origin}] for the same prefix, select the best path using simplified BGP decision process: 1) Highest local_pref, 2) Shortest AS path, 3) Lowest MED, 4) Origin: IGP < EGP < INCOMPLETE (lower is better). Return the index of the best route.",
    examples: ["bgpBestPath(routes)"],
    constraints: ["At least one route", "origin is 'IGP', 'EGP', or 'INCOMPLETE'"],
    functionName: "bgpBestPath",
    starterCode: `function bgpBestPath(routes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { prefix: "10.0.0.0/8", asPath: [100, 200], localPref: 100, med: 50, origin: "IGP" },
          { prefix: "10.0.0.0/8", asPath: [300], localPref: 200, med: 100, origin: "IGP" },
        ]],
        expected: 1,
        label: "Higher local_pref wins",
      },
      {
        input: [[
          { prefix: "10.0.0.0/8", asPath: [100, 200, 300], localPref: 100, med: 50, origin: "IGP" },
          { prefix: "10.0.0.0/8", asPath: [400], localPref: 100, med: 100, origin: "IGP" },
        ]],
        expected: 1,
        label: "Shorter AS path wins",
      },
      {
        input: [[
          { prefix: "10.0.0.0/8", asPath: [100], localPref: 100, med: 50, origin: "EGP" },
          { prefix: "10.0.0.0/8", asPath: [200], localPref: 100, med: 50, origin: "IGP" },
        ]],
        expected: 1,
        label: "IGP origin wins over EGP",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 14 – EXPERT HIGH: Routing advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "net-distance-vector",
    title: "Distance Vector Routing",
    difficulty: "14-expert-high",
    category: "Networking",
    description:
      "Implement one iteration of the distance vector (Bellman-Ford) routing algorithm. Given each router's current distance table {router: {dest: cost}} and the network topology {router: [neighbors]}, compute the updated distance table after one exchange of routing information. Each router adopts shorter paths learned from neighbors (neighbor_cost + neighbor's distance to dest). Return the updated tables.",
    examples: ["distanceVector(tables, topology)"],
    constraints: ["Cost to self is always 0"],
    functionName: "distanceVector",
    starterCode: `function distanceVector(tables, topology, linkCosts) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { A: { A: 0, B: 1 }, B: { A: 1, B: 0, C: 1 }, C: { B: 1, C: 0 } },
          { A: ["B"], B: ["A", "C"], C: ["B"] },
          { "A-B": 1, "B-A": 1, "B-C": 1, "C-B": 1 },
        ],
        expected: { A: { A: 0, B: 1, C: 2 }, B: { A: 1, B: 0, C: 1 }, C: { A: 2, B: 1, C: 0 } },
        label: "A learns about C through B",
      },
    ],
  },
  {
    id: "net-route-summarization",
    title: "Route Summarization (Supernetting)",
    difficulty: "14-expert-high",
    category: "Networking",
    description:
      'Given an array of CIDR network strings, find the smallest single CIDR block that contains all of them. Return the summary route as a CIDR string.',
    examples: ['summarizeRoutes(["192.168.0.0/24", "192.168.1.0/24"]) => "192.168.0.0/23"'],
    constraints: ["All inputs are valid CIDR blocks"],
    functionName: "summarizeRoutes",
    starterCode: `function summarizeRoutes(routes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["192.168.0.0/24", "192.168.1.0/24"]],
        expected: "192.168.0.0/23",
        label: "Two /24s",
      },
      {
        input: [["10.0.0.0/24", "10.0.1.0/24", "10.0.2.0/24", "10.0.3.0/24"]],
        expected: "10.0.0.0/22",
        label: "Four /24s",
      },
      {
        input: [["172.16.0.0/16"]],
        expected: "172.16.0.0/16",
        label: "Single route",
      },
    ],
  },
  {
    id: "net-firewall-rules",
    title: "Firewall Rule Evaluation",
    difficulty: "14-expert-high",
    category: "Networking",
    description:
      'Given an ordered list of firewall rules [{action, srcIP, dstIP, dstPort, protocol}] and a packet {srcIP, dstIP, dstPort, protocol}, evaluate the rules in order. IP values can be "any" for wildcard or a specific IP. Port can be "any" or a number. Return the action ("allow" or "deny") of the first matching rule, or "deny" as default.',
    examples: ['evaluateFirewall(rules, packet)'],
    constraints: ["Rules are evaluated top-to-bottom, first match wins"],
    functionName: "evaluateFirewall",
    starterCode: `function evaluateFirewall(rules, packet) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { action: "allow", srcIP: "any", dstIP: "any", dstPort: 80, protocol: "tcp" },
            { action: "deny", srcIP: "any", dstIP: "any", dstPort: "any", protocol: "any" },
          ],
          { srcIP: "1.2.3.4", dstIP: "5.6.7.8", dstPort: 80, protocol: "tcp" },
        ],
        expected: "allow",
        label: "HTTP allowed",
      },
      {
        input: [
          [
            { action: "allow", srcIP: "any", dstIP: "any", dstPort: 80, protocol: "tcp" },
            { action: "deny", srcIP: "any", dstIP: "any", dstPort: "any", protocol: "any" },
          ],
          { srcIP: "1.2.3.4", dstIP: "5.6.7.8", dstPort: 22, protocol: "tcp" },
        ],
        expected: "deny",
        label: "SSH denied",
      },
      {
        input: [
          [],
          { srcIP: "1.2.3.4", dstIP: "5.6.7.8", dstPort: 80, protocol: "tcp" },
        ],
        expected: "deny",
        label: "Default deny",
      },
    ],
  },
  {
    id: "net-acl-evaluation",
    title: "Access Control List with CIDR",
    difficulty: "14-expert-high",
    category: "Networking",
    description:
      'Given ACL rules [{action, network (CIDR), port, protocol}] and a packet {srcIP, dstPort, protocol}, evaluate in order. An ACL rule matches if the srcIP is in the network CIDR range, the port matches (or rule port is "any"), and protocol matches (or rule protocol is "any"). Return action of first match or "deny".',
    examples: ["evaluateACL(rules, packet)"],
    constraints: ["First match wins"],
    functionName: "evaluateACL",
    starterCode: `function evaluateACL(rules, packet) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ action: "allow", network: "192.168.1.0/24", port: 80, protocol: "tcp" }],
          { srcIP: "192.168.1.50", dstPort: 80, protocol: "tcp" },
        ],
        expected: "allow",
        label: "In subnet, allowed",
      },
      {
        input: [
          [{ action: "allow", network: "192.168.1.0/24", port: 80, protocol: "tcp" }],
          { srcIP: "10.0.0.1", dstPort: 80, protocol: "tcp" },
        ],
        expected: "deny",
        label: "Not in subnet, default deny",
      },
      {
        input: [
          [
            { action: "deny", network: "10.0.0.0/8", port: "any", protocol: "any" },
            { action: "allow", network: "0.0.0.0/0", port: "any", protocol: "any" },
          ],
          { srcIP: "10.1.2.3", dstPort: 443, protocol: "tcp" },
        ],
        expected: "deny",
        label: "Deny 10/8 first",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 15 – MASTER LOW: TLS & Security basics
  // ══════════════════════════════════════════════════════════
  {
    id: "net-tls-handshake-steps",
    title: "TLS Handshake Steps",
    difficulty: "15-master-low",
    category: "Networking",
    description:
      'Simulate TLS 1.2 handshake message exchange. Given client and server parameters {supportedVersions, cipherSuites, randomBytes}, return an array of handshake messages in order: [{type, from, content}]. Messages: ClientHello, ServerHello (picks highest common version, first common cipher), Certificate, ServerHelloDone, ClientKeyExchange, ChangeCipherSpec (both sides), Finished (both sides).',
    examples: ["tlsHandshake(clientParams, serverParams)"],
    constraints: ["At least one common cipher suite"],
    functionName: "tlsHandshake",
    starterCode: `function tlsHandshake(clientParams, serverParams) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { cipherSuites: ["AES_128_GCM", "AES_256_GCM"], random: "client_random" },
          { cipherSuites: ["AES_256_GCM", "AES_128_GCM"], random: "server_random" },
        ],
        expected: [
          { type: "ClientHello", from: "client", cipherSuites: ["AES_128_GCM", "AES_256_GCM"], random: "client_random" },
          { type: "ServerHello", from: "server", cipherSuite: "AES_128_GCM", random: "server_random" },
          { type: "Certificate", from: "server" },
          { type: "ServerHelloDone", from: "server" },
          { type: "ClientKeyExchange", from: "client" },
          { type: "ChangeCipherSpec", from: "client" },
          { type: "Finished", from: "client" },
          { type: "ChangeCipherSpec", from: "server" },
          { type: "Finished", from: "server" },
        ],
        label: "Standard TLS handshake",
      },
    ],
  },
  {
    id: "net-cert-chain",
    title: "Certificate Chain Validation",
    difficulty: "15-master-low",
    category: "Networking",
    description:
      "Given an array of certificates [{subject, issuer, validFrom, validTo}] and a current timestamp, validate the certificate chain. A valid chain: (1) each cert's issuer matches the next cert's subject, (2) the last cert is self-signed (issuer === subject), (3) all certs are within validity period. Return true if the chain is valid.",
    examples: ["validateCertChain(certs, currentTime)"],
    constraints: ["Certs are ordered from leaf to root"],
    functionName: "validateCertChain",
    starterCode: `function validateCertChain(certs, currentTime) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { subject: "example.com", issuer: "IntermediateCA", validFrom: 0, validTo: 1000 },
            { subject: "IntermediateCA", issuer: "RootCA", validFrom: 0, validTo: 2000 },
            { subject: "RootCA", issuer: "RootCA", validFrom: 0, validTo: 5000 },
          ],
          500,
        ],
        expected: true,
        label: "Valid chain",
      },
      {
        input: [
          [
            { subject: "example.com", issuer: "IntermediateCA", validFrom: 0, validTo: 100 },
            { subject: "IntermediateCA", issuer: "RootCA", validFrom: 0, validTo: 2000 },
            { subject: "RootCA", issuer: "RootCA", validFrom: 0, validTo: 5000 },
          ],
          500,
        ],
        expected: false,
        label: "Leaf cert expired",
      },
      {
        input: [
          [
            { subject: "example.com", issuer: "UnknownCA", validFrom: 0, validTo: 1000 },
            { subject: "IntermediateCA", issuer: "RootCA", validFrom: 0, validTo: 2000 },
            { subject: "RootCA", issuer: "RootCA", validFrom: 0, validTo: 5000 },
          ],
          500,
        ],
        expected: false,
        label: "Broken chain",
      },
    ],
  },
  {
    id: "net-diffie-hellman",
    title: "Diffie-Hellman Key Exchange",
    difficulty: "15-master-low",
    category: "Networking",
    description:
      "Simulate Diffie-Hellman key exchange. Given prime p, generator g, Alice's private key a, and Bob's private key b: compute Alice's public key (g^a mod p), Bob's public key (g^b mod p), and the shared secret (both should compute the same). Return { alicePublic, bobPublic, sharedSecret }.",
    examples: ["diffieHellman(23, 5, 6, 15)"],
    constraints: ["Use modular exponentiation to avoid overflow for small primes"],
    functionName: "diffieHellman",
    starterCode: `function diffieHellman(p, g, a, b) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [23, 5, 6, 15],
        expected: { alicePublic: 8, bobPublic: 19, sharedSecret: 2 },
        label: "Classic example",
      },
      {
        input: [13, 6, 5, 7],
        expected: { alicePublic: 2, bobPublic: 7, sharedSecret: 11 },
        label: "p=13",
      },
    ],
  },
  {
    id: "net-caesar-cipher",
    title: "Simple Network Encryption (Caesar)",
    difficulty: "15-master-low",
    category: "Networking",
    description:
      'Implement Caesar cipher encryption and decryption for network messages. Given a message string, a shift value, and a mode ("encrypt" or "decrypt"), apply the Caesar cipher to alphabetic characters only (preserve case and non-alpha characters). Return the result.',
    examples: ['caesarCipher("Hello", 3, "encrypt") => "Khoor"'],
    constraints: ["shift is 0-25"],
    functionName: "caesarCipher",
    starterCode: `function caesarCipher(message, shift, mode) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello", 3, "encrypt"], expected: "Khoor", label: "Encrypt" },
      { input: ["Khoor", 3, "decrypt"], expected: "Hello", label: "Decrypt" },
      { input: ["abc XYZ!", 1, "encrypt"], expected: "bcd YZA!", label: "Mixed with punctuation" },
      { input: ["Test 123", 0, "encrypt"], expected: "Test 123", label: "No shift" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16 – MASTER: PKI & security advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "net-hash-function",
    title: "Simple Hash Function",
    difficulty: "16-master",
    category: "Networking",
    description:
      "Implement a simple hash function for network integrity checking. Given a string and a hash table size n, compute the hash by summing char codes and returning sum % n.",
    examples: ['simpleHash("hello", 100) => 32'],
    constraints: ["n >= 1", "String is non-empty"],
    functionName: "simpleHash",
    starterCode: `function simpleHash(str, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", 100], expected: 32, label: "hello mod 100" },
      { input: ["abc", 10], expected: 4, label: "abc mod 10" },
      { input: ["a", 1], expected: 0, label: "Always 0 for n=1" },
      { input: ["test", 256], expected: 192, label: "test mod 256" },
    ],
  },
  {
    id: "net-hmac-verify",
    title: "HMAC-like Verification",
    difficulty: "16-master",
    category: "Networking",
    description:
      "Implement a simplified HMAC verification. Given a message string, a key string, and an expected hash, compute a simple keyed hash: sum of (charCode(message[i]) XOR charCode(key[i % keyLen])) for all i, then mod 65536. Return true if computed hash matches expected.",
    examples: ['verifyHMAC("hello", "key", expectedHash)'],
    constraints: ["key is non-empty"],
    functionName: "verifyHMAC",
    starterCode: `function verifyHMAC(message, key, expectedHash) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "key", 392], expected: true, label: "Valid HMAC" },
      { input: ["hello", "key", 999], expected: false, label: "Invalid HMAC" },
      { input: ["abc", "x", 27], expected: true, label: "Short key" },
    ],
  },
  {
    id: "net-rsa-simple",
    title: "Simplified RSA Encryption",
    difficulty: "16-master",
    category: "Networking",
    description:
      "Implement simplified RSA. Given public key {e, n} and a message as a number m, compute ciphertext c = m^e mod n using modular exponentiation. Also given private key {d, n}, decrypt c = c^d mod n. Return { encrypted, decrypted }.",
    examples: ["simpleRSA({e:7, n:33}, {d:3, n:33}, 2)"],
    constraints: ["m < n", "Use modular exponentiation"],
    functionName: "simpleRSA",
    starterCode: `function simpleRSA(publicKey, privateKey, message) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ e: 7, n: 33 }, { d: 3, n: 33 }, 2], expected: { encrypted: 29, decrypted: 2 }, label: "p=3,q=11" },
      { input: [{ e: 17, n: 3233 }, { d: 413, n: 3233 }, 65], expected: { encrypted: 2790, decrypted: 65 }, label: "p=61,q=53" },
    ],
  },
  {
    id: "net-jwt-parse",
    title: "Parse JWT Token",
    difficulty: "16-master",
    category: "Networking",
    description:
      'Given a JWT token string (three base64url-encoded parts separated by dots), decode the header and payload (ignore signature verification). Return { header, payload } as parsed JSON objects. For base64url: replace - with + and _ with / before decoding.',
    examples: ['parseJWT("eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.sig")'],
    constraints: ["Input is a well-formed JWT with 3 parts"],
    functionName: "parseJWT",
    starterCode: `function parseJWT(token) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.signature"],
        expected: { header: { alg: "HS256" }, payload: { sub: "1234567890" } },
        label: "Simple JWT",
      },
      {
        input: ["eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJpc3MiOiJ0ZXN0In0.sig"],
        expected: { header: { typ: "JWT", alg: "RS256" }, payload: { iss: "test" } },
        label: "JWT with typ",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 17 – MASTER HIGH: Load balancing
  // ══════════════════════════════════════════════════════════
  {
    id: "net-round-robin",
    title: "Round Robin Load Balancer",
    difficulty: "17-master-high",
    category: "Networking",
    description:
      "Implement a round-robin load balancer. Given an array of server names and a number of requests, return an array showing which server handles each request (cycling through servers in order).",
    examples: ['roundRobin(["s1","s2","s3"], 5) => ["s1","s2","s3","s1","s2"]'],
    constraints: ["servers.length >= 1", "requests >= 0"],
    functionName: "roundRobin",
    starterCode: `function roundRobin(servers, requests) {\n  // Your code here\n}`,
    testCases: [
      { input: [["s1", "s2", "s3"], 5], expected: ["s1", "s2", "s3", "s1", "s2"], label: "3 servers, 5 requests" },
      { input: [["s1"], 3], expected: ["s1", "s1", "s1"], label: "Single server" },
      { input: [["a", "b"], 0], expected: [], label: "No requests" },
      { input: [["x", "y"], 4], expected: ["x", "y", "x", "y"], label: "Even distribution" },
    ],
  },
  {
    id: "net-weighted-round-robin",
    title: "Weighted Round Robin",
    difficulty: "17-master-high",
    category: "Networking",
    description:
      "Implement weighted round-robin load balancing. Given servers [{name, weight}] and a number of requests, distribute requests proportionally. A server with weight 3 gets 3x more requests than one with weight 1. Cycle through servers, repeating each server 'weight' times per cycle.",
    examples: ['weightedRR([{name:"s1",weight:2},{name:"s2",weight:1}], 6)'],
    constraints: ["All weights >= 1"],
    functionName: "weightedRR",
    starterCode: `function weightedRR(servers, requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "s1", weight: 2 }, { name: "s2", weight: 1 }], 6],
        expected: ["s1", "s1", "s2", "s1", "s1", "s2"],
        label: "2:1 weight ratio",
      },
      {
        input: [[{ name: "a", weight: 1 }, { name: "b", weight: 1 }], 4],
        expected: ["a", "b", "a", "b"],
        label: "Equal weights",
      },
      {
        input: [[{ name: "x", weight: 3 }], 5],
        expected: ["x", "x", "x", "x", "x"],
        label: "Single server",
      },
    ],
  },
  {
    id: "net-least-connections",
    title: "Least Connections Load Balancer",
    difficulty: "17-master-high",
    category: "Networking",
    description:
      "Implement a least-connections load balancer. Given servers [name] and events [{type, requestId}] where type is 'new' (assign to least-loaded server, break ties by first server) or 'complete' (a specific requestId finishes), return an array of server assignments for each 'new' event.",
    examples: ['leastConn(["s1","s2"], [{type:"new",requestId:1},{type:"new",requestId:2}])'],
    constraints: ["requestIds are unique for new events"],
    functionName: "leastConn",
    starterCode: `function leastConn(servers, events) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          ["s1", "s2"],
          [
            { type: "new", requestId: 1 },
            { type: "new", requestId: 2 },
            { type: "complete", requestId: 1 },
            { type: "new", requestId: 3 },
          ],
        ],
        expected: ["s1", "s2", "s1"],
        label: "Balance and release",
      },
      {
        input: [
          ["a", "b", "c"],
          [
            { type: "new", requestId: 1 },
            { type: "new", requestId: 2 },
            { type: "new", requestId: 3 },
          ],
        ],
        expected: ["a", "b", "c"],
        label: "Distribute evenly",
      },
    ],
  },
  {
    id: "net-consistent-hash",
    title: "Consistent Hashing",
    difficulty: "17-master-high",
    category: "Networking",
    description:
      "Implement consistent hashing. Given a list of server names and a hash function (sum of char codes mod ringSize), place servers on a ring of size ringSize. For each key in the input keys array, hash the key and find the next server clockwise on the ring. Return an array of server assignments.",
    examples: ['consistentHash(["s1","s2"], ["key1","key2"], 360)'],
    constraints: ["ringSize >= servers.length"],
    functionName: "consistentHash",
    starterCode: `function consistentHash(servers, keys, ringSize) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["serverA", "serverB"], ["req1", "req2", "req3"], 100],
        expected: ["serverA", "serverB", "serverB"],
        label: "Two servers, three keys",
      },
      {
        input: [["s1"], ["a", "b", "c"], 50],
        expected: ["s1", "s1", "s1"],
        label: "Single server gets all",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18 – GRANDMASTER: Advanced load balancing
  // ══════════════════════════════════════════════════════════
  {
    id: "net-health-check-lb",
    title: "Load Balancer with Health Checks",
    difficulty: "18-grandmaster",
    category: "Networking",
    description:
      "Implement a round-robin load balancer that skips unhealthy servers. Given servers [{name, healthy}] and a number of requests, distribute only to healthy servers. If no servers are healthy, return 'no_server' for that request. Return array of assignments.",
    examples: ['healthLB([{name:"s1",healthy:true},{name:"s2",healthy:false}], 3)'],
    constraints: ["At least one server in list"],
    functionName: "healthLB",
    starterCode: `function healthLB(servers, requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "s1", healthy: true }, { name: "s2", healthy: false }, { name: "s3", healthy: true }], 4],
        expected: ["s1", "s3", "s1", "s3"],
        label: "Skip unhealthy",
      },
      {
        input: [[{ name: "s1", healthy: false }], 2],
        expected: ["no_server", "no_server"],
        label: "All unhealthy",
      },
      {
        input: [[{ name: "s1", healthy: true }, { name: "s2", healthy: true }], 3],
        expected: ["s1", "s2", "s1"],
        label: "All healthy",
      },
    ],
  },
  {
    id: "net-rate-limiter",
    title: "Token Bucket Rate Limiter",
    difficulty: "18-grandmaster",
    category: "Networking",
    description:
      "Implement a token bucket rate limiter. Given bucketSize (max tokens), refillRate (tokens per second), and an array of request timestamps (in seconds, sorted ascending), determine which requests are allowed. Start with a full bucket. Tokens refill continuously. Each request consumes 1 token. Return an array of booleans.",
    examples: ["tokenBucket(3, 1, [0, 0.5, 1, 1.5, 2])"],
    constraints: ["bucketSize >= 1", "refillRate > 0"],
    functionName: "tokenBucket",
    starterCode: `function tokenBucket(bucketSize, refillRate, requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, 1, [0, 0, 0, 0, 1, 2]],
        expected: [true, true, true, false, true, true],
        label: "Burst then refill",
      },
      {
        input: [1, 1, [0, 0.5, 1.5]],
        expected: [true, false, true],
        label: "Small bucket",
      },
      {
        input: [2, 10, [0, 0, 0, 0.1, 0.1, 0.2]],
        expected: [true, true, false, true, true, true],
        label: "Fast refill",
      },
    ],
  },
  {
    id: "net-session-affinity",
    title: "Session Affinity (Sticky Sessions)",
    difficulty: "18-grandmaster",
    category: "Networking",
    description:
      "Implement a load balancer with session affinity. Given servers [name] and requests [{clientId, sessionId?}], assign a client to a server on first request (round-robin among servers). Subsequent requests from the same clientId go to the same server. Return array of server assignments.",
    examples: ['stickyLB(["s1","s2"], [{clientId:"c1"},{clientId:"c2"},{clientId:"c1"}])'],
    constraints: ["At least one server"],
    functionName: "stickyLB",
    starterCode: `function stickyLB(servers, requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          ["s1", "s2"],
          [{ clientId: "c1" }, { clientId: "c2" }, { clientId: "c1" }, { clientId: "c3" }],
        ],
        expected: ["s1", "s2", "s1", "s1"],
        label: "Sticky sessions",
      },
      {
        input: [
          ["a", "b", "c"],
          [{ clientId: "x" }, { clientId: "x" }, { clientId: "x" }],
        ],
        expected: ["a", "a", "a"],
        label: "Same client same server",
      },
    ],
  },
  {
    id: "net-geo-lb",
    title: "Geo-based Load Balancer",
    difficulty: "18-grandmaster",
    category: "Networking",
    description:
      "Implement a geo-based load balancer. Given servers [{name, lat, lon}] and requests [{clientLat, clientLon}], assign each request to the nearest server using Euclidean distance. Return array of server names.",
    examples: ["geoLB(servers, requests)"],
    constraints: ["At least one server"],
    functionName: "geoLB",
    starterCode: `function geoLB(servers, requests) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ name: "us-east", lat: 40, lon: -74 }, { name: "eu-west", lat: 51, lon: 0 }],
          [{ clientLat: 42, clientLon: -71 }, { clientLat: 48, clientLon: 2 }],
        ],
        expected: ["us-east", "eu-west"],
        label: "US and EU clients",
      },
      {
        input: [
          [{ name: "s1", lat: 0, lon: 0 }, { name: "s2", lat: 10, lon: 10 }],
          [{ clientLat: 5, clientLon: 5 }],
        ],
        expected: ["s1"],
        label: "Equidistant picks first",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19 – LEGENDARY: Network topology
  // ══════════════════════════════════════════════════════════
  {
    id: "net-spanning-tree",
    title: "Spanning Tree Protocol",
    difficulty: "19-legendary",
    category: "Networking",
    description:
      "Implement a simplified Spanning Tree Protocol. Given a network graph {switchId: [{neighbor, cost}]} and a root switch ID, compute the spanning tree using BFS/Dijkstra from root. Return an object mapping each switch to its parent in the spanning tree (root maps to null).",
    examples: ['spanningTree({A:[{neighbor:"B",cost:1}],B:[{neighbor:"A",cost:1}]}, "A")'],
    constraints: ["Graph is connected", "Switch IDs are strings"],
    functionName: "spanningTree",
    starterCode: `function spanningTree(graph, root) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          {
            A: [{ neighbor: "B", cost: 1 }, { neighbor: "C", cost: 4 }],
            B: [{ neighbor: "A", cost: 1 }, { neighbor: "C", cost: 2 }],
            C: [{ neighbor: "A", cost: 4 }, { neighbor: "B", cost: 2 }],
          },
          "A",
        ],
        expected: { A: null, B: "A", C: "B" },
        label: "Triangle, shortest paths",
      },
      {
        input: [
          {
            R: [{ neighbor: "S1", cost: 1 }, { neighbor: "S2", cost: 1 }],
            S1: [{ neighbor: "R", cost: 1 }],
            S2: [{ neighbor: "R", cost: 1 }],
          },
          "R",
        ],
        expected: { R: null, S1: "R", S2: "R" },
        label: "Star topology",
      },
    ],
  },
  {
    id: "net-topology-type",
    title: "Detect Network Topology",
    difficulty: "19-legendary",
    category: "Networking",
    description:
      'Given a network graph as adjacency list {node: [neighbors]}, detect the topology type. Return "star" if one node connects to all others and others connect only to it. Return "ring" if every node has exactly 2 neighbors and the graph forms a single cycle. Return "mesh" if every node connects to every other node. Return "bus" if the graph is a simple path (two nodes have 1 neighbor, rest have 2). Otherwise return "hybrid".',
    examples: ['detectTopology({A:["B","C","D"],B:["A"],C:["A"],D:["A"]}) => "star"'],
    constraints: ["At least 3 nodes"],
    functionName: "detectTopology",
    starterCode: `function detectTopology(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ A: ["B", "C", "D"], B: ["A"], C: ["A"], D: ["A"] }],
        expected: "star",
        label: "Star topology",
      },
      {
        input: [{ A: ["B", "D"], B: ["A", "C"], C: ["B", "D"], D: ["C", "A"] }],
        expected: "ring",
        label: "Ring topology",
      },
      {
        input: [{ A: ["B", "C"], B: ["A", "C"], C: ["A", "B"] }],
        expected: "mesh",
        label: "Full mesh",
      },
      {
        input: [{ A: ["B"], B: ["A", "C"], C: ["B", "D"], D: ["C"] }],
        expected: "bus",
        label: "Bus topology",
      },
    ],
  },
  {
    id: "net-sdn-flow-rules",
    title: "SDN Flow Rule Matching",
    difficulty: "19-legendary",
    category: "Networking",
    description:
      'Given SDN flow rules [{priority, match: {srcIP?, dstIP?, dstPort?, protocol?}, action}] and a packet {srcIP, dstIP, dstPort, protocol}, find the matching rule with the highest priority. A match field that is undefined matches any value. Return the action string or "drop" if no rule matches.',
    examples: ["sdnMatch(rules, packet)"],
    constraints: ["Higher priority number = higher priority"],
    functionName: "sdnMatch",
    starterCode: `function sdnMatch(rules, packet) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { priority: 100, match: { dstPort: 80 }, action: "forward:1" },
            { priority: 200, match: { srcIP: "10.0.0.1", dstPort: 80 }, action: "forward:2" },
          ],
          { srcIP: "10.0.0.1", dstIP: "10.0.0.2", dstPort: 80, protocol: "tcp" },
        ],
        expected: "forward:2",
        label: "Higher priority wins",
      },
      {
        input: [
          [{ priority: 50, match: { protocol: "udp" }, action: "forward:3" }],
          { srcIP: "1.1.1.1", dstIP: "2.2.2.2", dstPort: 53, protocol: "tcp" },
        ],
        expected: "drop",
        label: "No match",
      },
    ],
  },
  {
    id: "net-network-diameter",
    title: "Network Diameter",
    difficulty: "19-legendary",
    category: "Networking",
    description:
      "Given a network topology as an adjacency list {node: [neighbors]} (unweighted), compute the network diameter: the longest shortest path between any two nodes. Use BFS from each node. Return the diameter as a number of hops.",
    examples: ['networkDiameter({A:["B"],B:["A","C"],C:["B"]}) => 2'],
    constraints: ["Graph is connected", "At least 2 nodes"],
    functionName: "networkDiameter",
    starterCode: `function networkDiameter(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ A: ["B"], B: ["A", "C"], C: ["B"] }],
        expected: 2,
        label: "Linear 3 nodes",
      },
      {
        input: [{ A: ["B", "C"], B: ["A", "C"], C: ["A", "B"] }],
        expected: 1,
        label: "Full mesh = 1",
      },
      {
        input: [{ A: ["B"], B: ["A", "C"], C: ["B", "D"], D: ["C"] }],
        expected: 3,
        label: "Linear 4 nodes",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 20 – IMPOSSIBLE: Packet capture & analysis
  // ══════════════════════════════════════════════════════════
  {
    id: "net-pcap-analyze",
    title: "Packet Capture Analysis",
    difficulty: "20-impossible",
    category: "Networking",
    description:
      'Given an array of captured packets [{timestamp, srcIP, dstIP, srcPort, dstPort, protocol, size}], analyze the capture and return statistics: { totalPackets, totalBytes, uniqueSrcIPs, uniqueDstIPs, protocolBreakdown: {protocol: count}, topTalker: {ip, bytes} }. topTalker is the source IP with the most total bytes sent.',
    examples: ["analyzePcap(packets)"],
    constraints: ["At least one packet"],
    functionName: "analyzePcap",
    starterCode: `function analyzePcap(packets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { timestamp: 0, srcIP: "10.0.0.1", dstIP: "10.0.0.2", srcPort: 12345, dstPort: 80, protocol: "tcp", size: 100 },
          { timestamp: 1, srcIP: "10.0.0.1", dstIP: "10.0.0.3", srcPort: 12346, dstPort: 443, protocol: "tcp", size: 200 },
          { timestamp: 2, srcIP: "10.0.0.2", dstIP: "10.0.0.1", srcPort: 80, dstPort: 12345, protocol: "tcp", size: 500 },
        ]],
        expected: {
          totalPackets: 3,
          totalBytes: 800,
          uniqueSrcIPs: 2,
          uniqueDstIPs: 3,
          protocolBreakdown: { tcp: 3 },
          topTalker: { ip: "10.0.0.2", bytes: 500 },
        },
        label: "Basic capture",
      },
    ],
  },
  {
    id: "net-detect-syn-flood",
    title: "Detect SYN Flood Attack",
    difficulty: "20-impossible",
    category: "Networking",
    description:
      'Given an array of TCP packets [{timestamp, srcIP, dstIP, flags}] where flags can include "SYN", "SYN-ACK", "ACK", detect potential SYN flood attacks. A SYN flood is detected when a single destination IP receives more than threshold SYN packets within a time window (seconds) without corresponding ACK completions. Return an array of {targetIP, synCount} for attacked IPs.',
    examples: ["detectSynFlood(packets, threshold, windowSize)"],
    constraints: ["Packets are sorted by timestamp"],
    functionName: "detectSynFlood",
    starterCode: `function detectSynFlood(packets, threshold, windowSize) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { timestamp: 0, srcIP: "1.1.1.1", dstIP: "10.0.0.1", flags: "SYN" },
            { timestamp: 0.1, srcIP: "1.1.1.2", dstIP: "10.0.0.1", flags: "SYN" },
            { timestamp: 0.2, srcIP: "1.1.1.3", dstIP: "10.0.0.1", flags: "SYN" },
            { timestamp: 0.3, srcIP: "1.1.1.4", dstIP: "10.0.0.1", flags: "SYN" },
            { timestamp: 0.4, srcIP: "1.1.1.5", dstIP: "10.0.0.1", flags: "SYN" },
          ],
          3,
          1,
        ],
        expected: [{ targetIP: "10.0.0.1", synCount: 5 }],
        label: "SYN flood detected",
      },
      {
        input: [
          [
            { timestamp: 0, srcIP: "1.1.1.1", dstIP: "10.0.0.1", flags: "SYN" },
            { timestamp: 0.1, srcIP: "10.0.0.1", dstIP: "1.1.1.1", flags: "SYN-ACK" },
            { timestamp: 0.2, srcIP: "1.1.1.1", dstIP: "10.0.0.1", flags: "ACK" },
          ],
          3,
          1,
        ],
        expected: [],
        label: "Normal handshake",
      },
    ],
  },
  {
    id: "net-flow-aggregation",
    title: "Network Flow Aggregation",
    difficulty: "20-impossible",
    category: "Networking",
    description:
      'Given raw packets [{srcIP, dstIP, srcPort, dstPort, protocol, size, timestamp}], aggregate them into flows. A flow is identified by the 5-tuple (srcIP, dstIP, srcPort, dstPort, protocol). Return an array of flows [{srcIP, dstIP, srcPort, dstPort, protocol, packets, bytes, startTime, endTime}] sorted by bytes descending.',
    examples: ["aggregateFlows(packets)"],
    constraints: ["At least one packet"],
    functionName: "aggregateFlows",
    starterCode: `function aggregateFlows(packets) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { srcIP: "10.0.0.1", dstIP: "10.0.0.2", srcPort: 1234, dstPort: 80, protocol: "tcp", size: 100, timestamp: 0 },
          { srcIP: "10.0.0.1", dstIP: "10.0.0.2", srcPort: 1234, dstPort: 80, protocol: "tcp", size: 200, timestamp: 1 },
          { srcIP: "10.0.0.3", dstIP: "10.0.0.2", srcPort: 5678, dstPort: 443, protocol: "tcp", size: 500, timestamp: 0.5 },
        ]],
        expected: [
          { srcIP: "10.0.0.3", dstIP: "10.0.0.2", srcPort: 5678, dstPort: 443, protocol: "tcp", packets: 1, bytes: 500, startTime: 0.5, endTime: 0.5 },
          { srcIP: "10.0.0.1", dstIP: "10.0.0.2", srcPort: 1234, dstPort: 80, protocol: "tcp", packets: 2, bytes: 300, startTime: 0, endTime: 1 },
        ],
        label: "Two flows, sorted by bytes",
      },
    ],
  },
  {
    id: "net-bandwidth-monitor",
    title: "Bandwidth Monitor",
    difficulty: "20-impossible",
    category: "Networking",
    description:
      "Given an array of packets [{timestamp, size}] and a time interval (in seconds), calculate bandwidth usage (bytes per second) for each interval. Return an array of {intervalStart, intervalEnd, bytesPerSecond}. Intervals start at 0 and cover the full range of timestamps.",
    examples: ["bandwidthMonitor(packets, interval)"],
    constraints: ["interval > 0", "Packets sorted by timestamp"],
    functionName: "bandwidthMonitor",
    starterCode: `function bandwidthMonitor(packets, interval) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { timestamp: 0, size: 100 },
            { timestamp: 0.5, size: 200 },
            { timestamp: 1.5, size: 300 },
            { timestamp: 2.5, size: 400 },
          ],
          1,
        ],
        expected: [
          { intervalStart: 0, intervalEnd: 1, bytesPerSecond: 300 },
          { intervalStart: 1, intervalEnd: 2, bytesPerSecond: 300 },
          { intervalStart: 2, intervalEnd: 3, bytesPerSecond: 400 },
        ],
        label: "1-second intervals",
      },
      {
        input: [
          [{ timestamp: 0, size: 500 }, { timestamp: 1, size: 500 }],
          2,
        ],
        expected: [
          { intervalStart: 0, intervalEnd: 2, bytesPerSecond: 500 },
        ],
        label: "2-second interval",
      },
    ],
  },
];
