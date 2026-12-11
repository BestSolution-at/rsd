// Monarch syntax highlighting for the remote-service-definition language.
export default {
    keywords: [
        '@id','@patch','@readonly','@rev','@stream','blob','boolean','descriminated-with','double','enum','error','file','float','include','int','local-date','local-date-time','local-time','long','mixin','offset-date-time','operation','patchable','record','scalar','service','short','string','throws','union','zoned-date-time'
    ],
    operators: [
        ',',':',';','=','?','|'
    ],
    symbols: /\(|\)|,|:|;|=|\?|\[|\]|\{|\||\}/,

    tokenizer: {
        initial: [
            { regex: /[_a-zA-Z][\w_]*/, action: { cases: { '@keywords': {"token":"keyword"}, '@default': {"token":"ID"} }} },
            { regex: /[0-9]+/, action: {"token":"number"} },
            { regex: /"(\\.|[^"\\])*"|'(\\.|[^'\\])*'/, action: {"token":"string"} },
            { regex: /<\*[\s\S]*?\*>/, action: {"token":"ML_DOC_COMMENT"} },
            { regex: /<<[^\n\r]*/, action: {"token":"SL_DOC_COMMENT"} },
            { include: '@whitespace' },
            { regex: /@symbols/, action: { cases: { '@operators': {"token":"operator"}, '@default': {"token":""} }} },
        ],
        whitespace: [
            { regex: /\s+/, action: {"token":"white"} },
            { regex: /\/\*/, action: {"token":"comment","next":"@comment"} },
            { regex: /\/\/[^\n\r]*/, action: {"token":"comment"} },
        ],
        comment: [
            { regex: /[^/\*]+/, action: {"token":"comment"} },
            { regex: /\*\//, action: {"token":"comment","next":"@pop"} },
            { regex: /[/\*]/, action: {"token":"comment"} },
        ],
    }
};
