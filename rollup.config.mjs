import terser from '@rollup/plugin-terser'

export default {
    input: 'src/bundle.js',
    output: {
        file: 'lib/claimable-balance-utils.js',
        format: 'umd',
        name: 'claimableBalanceUtils',
        exports: 'default',
        sourcemap: true,
        globals: {
            '@stellar/stellar-sdk': '@stellar/stellar-sdk'
        }
    },
    external: ['@stellar/stellar-sdk'],
    plugins: [terser()]
}
