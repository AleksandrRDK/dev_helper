export default function HttpCodesJS() {
    return (
        <>
            <h3 className="lang__subheader" id="http-codes">
                HTTP Status Codes — подробная таблица
            </h3>

            <table className="lang__table">
                <thead>
                    <tr>
                        <th>Код</th>
                        <th>Описание</th>
                    </tr>
                </thead>
                <tbody>
                    {/* 1xx */}
                    <tr>
                        <td colSpan={2}>
                            <b>1xx — Informational (информационные)</b>
                        </td>
                    </tr>
                    <tr>
                        <td>100</td>
                        <td>Continue — клиент может продолжать запрос</td>
                    </tr>
                    <tr>
                        <td>101</td>
                        <td>
                            Switching Protocols — сервер переключает протокол
                        </td>
                    </tr>
                    <tr>
                        <td>102</td>
                        <td>
                            Processing — сервер принял запрос и продолжает
                            обработку (WebDAV)
                        </td>
                    </tr>

                    {/* 2xx */}
                    <tr>
                        <td colSpan={2}>
                            <b>2xx — Success (успешные запросы)</b>
                        </td>
                    </tr>
                    <tr>
                        <td>200</td>
                        <td>OK — запрос успешно выполнен</td>
                    </tr>
                    <tr>
                        <td>201</td>
                        <td>Created — ресурс успешно создан</td>
                    </tr>
                    <tr>
                        <td>202</td>
                        <td>Accepted — запрос принят, но не обработан</td>
                    </tr>
                    <tr>
                        <td>204</td>
                        <td>
                            No Content — успешный запрос, тело ответа
                            отсутствует
                        </td>
                    </tr>

                    {/* 3xx */}
                    <tr>
                        <td colSpan={2}>
                            <b>3xx — Redirection (перенаправления)</b>
                        </td>
                    </tr>
                    <tr>
                        <td>301</td>
                        <td>Moved Permanently — ресурс перемещён навсегда</td>
                    </tr>
                    <tr>
                        <td>302</td>
                        <td>Found — ресурс временно доступен по другому URL</td>
                    </tr>
                    <tr>
                        <td>304</td>
                        <td>
                            Not Modified — ресурс не изменился, использовать кэш
                        </td>
                    </tr>

                    {/* 4xx */}
                    <tr>
                        <td colSpan={2}>
                            <b>4xx — Client Error (ошибки клиента)</b>
                        </td>
                    </tr>
                    <tr>
                        <td>400</td>
                        <td>Bad Request — неверный запрос</td>
                    </tr>
                    <tr>
                        <td>401</td>
                        <td>Unauthorized — требуется аутентификация</td>
                    </tr>
                    <tr>
                        <td>403</td>
                        <td>Forbidden — доступ запрещён</td>
                    </tr>
                    <tr>
                        <td>404</td>
                        <td>Not Found — ресурс не найден</td>
                    </tr>
                    <tr>
                        <td>409</td>
                        <td>
                            Conflict — конфликт запроса с текущим состоянием
                            ресурса
                        </td>
                    </tr>

                    {/* 5xx */}
                    <tr>
                        <td colSpan={2}>
                            <b>5xx — Server Error (ошибки сервера)</b>
                        </td>
                    </tr>
                    <tr>
                        <td>500</td>
                        <td>
                            Internal Server Error — внутренняя ошибка сервера
                        </td>
                    </tr>
                    <tr>
                        <td>501</td>
                        <td>
                            Not Implemented — сервер не поддерживает
                            функциональность
                        </td>
                    </tr>
                    <tr>
                        <td>502</td>
                        <td>
                            Bad Gateway — сервер получил некорректный ответ от
                            другого сервера
                        </td>
                    </tr>
                    <tr>
                        <td>503</td>
                        <td>
                            Service Unavailable — сервис временно недоступен
                        </td>
                    </tr>
                    <tr>
                        <td>504</td>
                        <td>
                            Gateway Timeout — таймаут при запросе к другому
                            серверу
                        </td>
                    </tr>
                </tbody>
            </table>
        </>
    );
}
