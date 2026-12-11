// Monarch syntax highlighting for the remote-service-persistence language.
export default {
    keywords: [
        '@container','@contains','@id','@ref','@rev','@unique-key','abstract','boolean','double','entity','enum','extends','float','include','int','local-date','local-date-time','local-time','long','mixin','offset-date-time','on','scalar','short','string','zoned-date-time'
    ],
    operators: [
        ',',':',';','=','?','|'
    ],
    symbols: /\(|\)|,|:|;|=|\?|\[\]|\{|\||\}/,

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
