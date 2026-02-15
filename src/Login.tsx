import { useConnect, useConnectors, useAccount } from 'wagmi';
import { useEffect } from 'react';

function Login() {
    // Hooks do Wagmi para gerenciar conexão e estado da conta
    const { connect, error, status } = useConnect();
    const { isConnected } = useAccount();
    const connectors = useConnectors();
   



    return (
        <div className='container px-4 py-5'>
            <div className='row flex-lg-row-reverse align-items-center g-5 py-5'>
                
                {/* Seção da Imagem: Lado direito em telas grandes */}
                <div className='col-10 col-sm-8 col-lg-6'>
                    <img
                        src="https://s2-g1.glbimg.com/oQkh9RvVno32h68-r06gXaPoskI=/0x0:984x554/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2023/q/Q/pAo4MYTy2WU6K4pqNpTw/bbb.jpeg"
                        className='d-block mx-lg-auto img-fluid rounded-3 shadow-lg'
                        alt="BBB Web3"
                        loading="lazy"
                    />
                </div>

                {/* Seção de Texto e Ação: Lado esquerdo */}
                <div className='col-lg-6'>
                    <h1 className='display-5 fw-bold text-body-emphasis lh-1 mb-3'>Webbb3</h1>
                    <p className='lead'>Votação <strong>on-chain</strong> do BBB.</p>
                    <p className='text-muted mb-4'>
                        Autentique-se com sua carteira digital para garantir que seu voto seja único e transparente na blockchain.
                    </p>

                    <div className='d-grid gap-2 d-md-flex justify-content-md-start'>
                        {/* Mapeia os conectores disponíveis (MetaMask, etc) */}
                        {connectors.map((connector) => (
                            <button
                                key={connector.uid}
                                type='button'
                                className='btn btn-primary btn-lg px-4 me-md-2 d-flex align-items-center'
                                onClick={() => connect({ connector })}
                                disabled={status === 'pending'}
                            >
                                {connector.name === 'MetaMask' && (
                                    <img 
                                        src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" 
                                        width="30" 
                                        className='me-2' 
                                        alt="MetaMask"
                                    />
                                )}
                                {status === 'pending' ? 'Conectando...' : `Conectar com ${connector.name}`}
                            </button>
                        ))}
                    </div>

                    {/* Exibição amigável de erros */}
                    {error && (
                        <div className="alert alert-danger mt-3 py-2" role="alert">
                            {error.message.includes('User rejected') 
                                ? 'Conexão recusada pelo usuário.' 
                                : 'Erro ao conectar. Tente novamente.'}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Login;