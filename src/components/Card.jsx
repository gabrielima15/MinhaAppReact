import './Card.css'
import dados from '../datasets/top30_paraiba.json'

function Card() {

    const top3 = dados.slice(0, 3)

    return (
        <div className="ranking-container">

            <h1 className="ranking-title">
                Ranking Escolar da Paraíba
            </h1>

            <p className="ranking-subtitle">
                Top 3 instituições com mais matrículas
            </p>


            <div className="ranking-header">

                <div className="header-left">
                    <span>RK</span>
                    <span>Instituição</span>
                </div>

                <span>Total Matrículas</span>

            </div>

            {
                top3.map((escola, index) => (

                    <div className="ranking-item-wrapper" key={index}>

                        <div className="time">

                            <span className="time-posicao">
                                {index + 1}
                            </span>

                            <div className="time-bolinha"></div>

                            <div className="time-info">

                                <div className="instituicao">
                                    {escola.NO_ENTIDADE}
                                </div>

                                <small className="localizacao">
                                    {escola.NO_MUNICIPIO} - {escola.SG_UF}
                                </small>

                            </div>

                        </div>

                        <span className="pontuacao">
                            {escola.QT_MAT_BAS}
                        </span>

                    </div>

                ))
            }

        </div>
    )
}

export default Card